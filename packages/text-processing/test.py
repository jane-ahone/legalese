import psycopg2
import os
from openai import OpenAI

from dotenv import load_dotenv, find_dotenv
_ = load_dotenv(find_dotenv()) 

DB_NAME = os.getenv("PG_DB")
DB_USER = os.getenv("PG_USER")
DB_PASS = os.getenv("PG_PASS")
DB_HOST = os.getenv("PG_HOST")
DB_PORT = os.getenv("PG_PORT", "5432")


# Initialize OpenAI client
client = OpenAI(api_key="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")

def get_embedding(text, model="text-embedding-3-small"):
    """Generate embedding for input text"""
    text = text.replace("\n", " ")
    response = client.embeddings.create(input=[text], model=model)
    return response.data[0].embedding

def search_similar_sections(query_text, limit=5):
    """Search for similar sections using vector similarity"""
    
    # Generate embedding for query
    print(f"Generating embedding for: '{query_text}'")
    query_embedding = get_embedding(query_text)
    
    # Connect to database
    conn = psycopg2.connect(
        dbname=DB_NAME,
        user=DB_USER,
        password=DB_PASS,
        host=DB_HOST,
        port=DB_PORT
    )

    cur = conn.cursor()
    
    # Search using cosine similarity
    # Note: Adjust the vector dimension (1536) based on your embedding model
    query = """
        SELECT 
            section_id,
            chap_id,
            section_num,
            title,
            description,
            1 - (embeddings <=> %s::vector) as similarity
        FROM tbl_p_sections
        WHERE embeddings IS NOT NULL
        ORDER BY embeddings <=> %s::vector
        LIMIT %s;
    """
    
    cur.execute(query, (query_embedding, query_embedding, limit))
    results = cur.fetchall()
    
    # Close connection
    cur.close()
    conn.close()
    
    return results

def main():
    # Get user input
    query = input("Enter your search query: ")
    
    print("\n" + "="*80)
    print("SEARCH RESULTS")
    print("="*80 + "\n")
    
    # Perform search
    results = search_similar_sections(query)
    
    # Display results
    for i, (section_id, chap_id, section_num, title, description, similarity) in enumerate(results, 1):
        print(f"{i}. Section ID: {section_id} (Chapter: {chap_id}, Section: {section_num})")
        print(f"   Title: {title}")
        print(f"   Description: {description}")
        print(f"   Similarity Score: {similarity:.4f}")
        print("-" * 80)

if __name__ == "__main__":
    main()