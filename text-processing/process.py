import pandas as pd
from openai import OpenAI
import numpy as np
import os
import tiktoken
import psycopg2
from psycopg2.extras import execute_batch

from dotenv import load_dotenv, find_dotenv
_ = load_dotenv(find_dotenv()) 



api_key  = os.environ['OPENAI_KEY'] 
client = OpenAI(api_key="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")

# Load your CSV file into a pandas DataFrame
df = pd.read_csv('tbl_p_sections.csv')


def safe(val):
    """Convert NaN/None/dict/list to clean string."""
    if pd.isna(val):
        return ""
    if isinstance(val, (dict, list, set)):
        # Convert to string list
        if len(val) == 0:
            return ""
        return ", ".join([str(v) for v in val])
    return str(val)

def build_rag_chunk(row):
    parts = []

    section_num = safe(row.get("section_num"))
    title = safe(row.get("title"))
    description = safe(row.get("description"))
    sub_section = safe(row.get("sub_section"))
    sub_title = safe(row.get("sub_title"))
    sub_description = safe(row.get("sub_description"))
    tags = safe(row.get("tags"))
    sub_tags = safe(row.get("sub_tags"))

    # Section
    if section_num and title:
        parts.append(f"Section {section_num} — {title}")

    # Description
    if description:
        parts.append("Description:")
        parts.append(description)

    # Subsection
    if sub_section and sub_title:
        parts.append(f"Subsection {sub_section} — {sub_title}")

    if sub_description:
        parts.append(sub_description)

    # Tags
    if tags:
        parts.append("Tags: " + tags)

    if sub_tags:
        parts.append("Sub-tags: " + sub_tags)

    # Combine safely
    parts = [p for p in parts if isinstance(p, str) and p.strip()]
    return "\n".join(parts)


# Apply to every row
df['chunk_text'] = df.apply(build_rag_chunk, axis=1)

print(df['chunk_text'][0])


def num_tokens_from_string(string: str, encoding_name: str) -> int:
    """Returns the number of tokens in a text string."""
    encoding = tiktoken.get_encoding(encoding_name)
    num_tokens = len(encoding.encode(string))
    return num_tokens


def get_embedding_cost(num_tokens):
    return num_tokens/1000*0.00002


def embed_in_batches(texts, batch_size=20):
    all_embeddings = []
    for start in range(0, len(texts), batch_size):
        end = start + batch_size
        batch = texts[start:end]
        response = client.embeddings.create(
            model="text-embedding-3-small",
            input=batch
        )
        batch_embeddings = [item.embedding for item in response.data]
        all_embeddings.extend(batch_embeddings)
    return all_embeddings

# Example: all chunks
all_text = df['chunk_text'].tolist()

# Generate embeddings
embeddings = embed_in_batches(all_text)
# embeddings = np.random.random(375).tolist()
df['embeddings'] = embeddings



# -----------------------------
# Insert into PostgreSQL
# -----------------------------
DB_NAME = os.getenv("PG_DB")
DB_USER = os.getenv("PG_USER")
DB_PASS = os.getenv("PG_PASS")
DB_HOST = os.getenv("PG_HOST")
DB_PORT = os.getenv("PG_PORT", "5432")

conn = psycopg2.connect(
    dbname=DB_NAME,
    user=DB_USER,
    password=DB_PASS,
    host=DB_HOST,
    port=DB_PORT
)

cursor = conn.cursor()


# SQL: update embedding column (vector type)
sql = """
UPDATE tbl_p_sections
SET embeddings = %s
WHERE section_id = %s;
"""

records = [
    (embedding, row["section_id"])
    for embedding, (_, row) in zip(df["embeddings"], df.iterrows())
]

# Execute fast batch update
execute_batch(cursor, sql, records)

conn.commit()
cursor.close()
conn.close()

print("Embeddings successfully written to PostgreSQL!")