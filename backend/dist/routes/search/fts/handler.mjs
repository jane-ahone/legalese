import { getSynonymns } from "../../../db/queries/synonyms.js";
import { filterColumnMapping } from "../../../types.js";
// Convert params to string, joined together by AND
export const filterParamsToString = (filters) => {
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
// Expand query and separate words using OR
export const prepareQuery = async (searchTerm) => {
    const searchWords = searchTerm.split(" ");
    const expandedWords = await Promise.all(searchWords.map(async (word) => {
        const result = await getSynonymns(word);
        if (result !== null) {
            return [word, ...result];
        }
        else {
            return [word];
        }
    }));
    const flattened = expandedWords.flat();
    return flattened.join(" OR ");
};
