import rawPenalNavigationMap from "../data/navigationMap.json" assert { type: "json" };

type NavigationMap = Array<Record<string, number>>;

interface ValidityReturns {
  status: boolean;
  data: Array<number>;
}

const navigationMap = rawPenalNavigationMap as NavigationMap;

console.log(navigationMap)
;

export function isUrlValid(currentNavData: number[]): ValidityReturns {
  // If we can return the last partNum and last chapter Num then the url is valid
  try {
    const lastPartNum = Number(
      Object.keys(navigationMap[currentNavData[0] - 1]).at(-1)
    );
    const lastChapterNum =
      navigationMap[currentNavData[0] - 1][currentNavData[1] - 1];

    return { status: true, data: [lastPartNum, lastChapterNum] };
  } catch {
    return { status: false, data: [] };
  }
}

export function nextUrl(
  currentNavData: number[],
  lastPartNum: number,
  lastChapNum: number
) {
  let bookNum = currentNavData[0];
  let partNum = currentNavData[1];
  let chapNum = currentNavData[2];

  console.log('Part Chap',lastPartNum, lastChapNum)

  if (chapNum < lastChapNum) {
    chapNum = chapNum + 1;
  } else if (chapNum == lastChapNum) {
    // If chapter number has reached maximum, we check if partNum has reached maximum
    //If not, we increment partNum and reset chapterNum to 1
    if (partNum != lastPartNum) {
      chapNum = 1;
      partNum = partNum + 1;
    } else if (partNum == lastPartNum) {
      // If part number has reached maximum, we check if bookNum has reached maximum
      //If not, we increment bookNum and reset chapterNum and partNum to 1

      if (bookNum != 2) {
        partNum = 1;
        chapNum = 1;
        bookNum = bookNum + 1;
      } else if (bookNum == 2) {
        // End of navigation
        return [null, null, null];
      }
    }
  }

  const url = `book-${bookNum}/part-${partNum}/chap-${chapNum}`;

  console.log(url);

  return [bookNum, partNum, chapNum];
}

export function previousUrl(
  currentNavData: number[],
  lastPartNum: number,
  lastChapNum: number
) {
  let [bookNum = 1, partNum = 1, chapNum = 1] = currentNavData;

  // If we're not at the first chapter, just go back one chapter
  if (chapNum > 1) {
    chapNum--;
  }
  // If we're at the first chapter, check if we can go to the previous part
  else if (chapNum === 1) {
    if (partNum > 1) {
      partNum--;
      chapNum = lastChapNum; // Go to the last chapter of the previous part
    }
    // If we're at the first chapter of the first part, check previous book
    else if (partNum === 1) {
      if (bookNum > 1) {
        bookNum--;
        partNum = lastPartNum; // Last part of the previous book
        chapNum = lastChapNum; // Last chapter of that part
      }
      // Already at the very beginning
      else if (bookNum === 1) {
        return [null, null, null];
      }
    }
  }

  const url = `book-${bookNum}/part-${partNum}/chap-${chapNum}`;

  console.log(url);

  return [bookNum, partNum, chapNum];
}

export function determineNextUrl(url: string) {

  console.log('Current url', url)
  const splitUrl = url.split("/penal/");

  if (splitUrl.length >= 2) {
    const result = splitUrl[1].match(
      /^book-\d+(?:\/part-\d+(?:\/chapter-\d+)?)?$/
    );

    if (result) {
      const path = result[0];
      const segments = path.split("/");

      // [bookNum, partNum, chapterNum]
      const currentNavData = segments.map((segment) => {
        return Number(segment.split("-")[1]);
      });

      const isValid = isUrlValid(currentNavData);

      if (isValid.status === false) {
        // Invalid url
        console.log("Wrong params");
        return;
      } else {
        // Valid url
        const nextUrlData = nextUrl(
          currentNavData,
          isValid.data[0],
          isValid.data[1]
        );
        const previousUrlData = previousUrl(
          currentNavData,
          isValid.data[0],
          isValid.data[1]
        );
    
      }

    }
  }
}
