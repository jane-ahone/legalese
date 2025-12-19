import { getSynonymns } from "../../../db/queries/synonyms.js";
import { Filters, filterColumnMapping } from "../../../types.js";

// Convert params to string, joined together by AND
export const filterParamsToString = (filters: Filters) => {
  let baseFilterQuery = "";
  if (filters) {
    const filtersArray = Object.entries(filters);

    for (let index = 0; index < filtersArray.length; index++) {
      const element = filtersArray[index];
      const string = `${filterColumnMapping[element[0]]} = ${element[1]} `;

      baseFilterQuery = baseFilterQuery.concat("AND ", string);
    }
  }

  return baseFilterQuery;
};

export const prepareQuery = async (searchTerm: string) => {
  const searchWords = searchTerm.split(" ");

  const expandedWords = await Promise.all(
    searchWords.map(async (word) => {
      const result = await getSynonymns(word);
      if (result && result.length > 0) {
        return [word, ...result];
      }
      return [word];
    })
  );

  console.log("Expanded words", expandedWords);

  const flattened = expandedWords.flat();

  return flattened.join(" | ");
};
