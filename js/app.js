const wordSearchForm = document.getElementById("word-search-form");
const copyBtn = document.getElementById("copy-btn");
const wordAppBody = document.getElementById("word-app-body");
const wordListContainer = document.getElementById("word-list");
const loadingSpinner = document.getElementById("spinner");
let wordNotFound = true;
const getInputWord = () => {
  wordSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let searchWord = wordSearchForm.search_word.value;
    fetchSynWords(searchWord);
    wordAppBody.style.display = "none";
  });
};
getInputWord();
const fetchSynWords = async (searchWord) => {
  let url = `https://api.datamuse.com/words?rel_syn=${searchWord}`;
  try {
    loadingSpinner.style.display = "flex";
    let response = await fetch(url);
    let fetchedData = await response.json();
    loadingSpinner.style.display = "none";
    renderWords(fetchedData);
    console.log("Responses:", fetchedData);
  } catch (error) {
    console.log("Error in getting response:", error);
  }
};
const renderWords = (wordsArr) => {
  let htmlCode;
  if (wordsArr.length > 0) {
    wordNotFound = false;
    htmlCode = wordsArr.map((word) => {
      return `<span class='word-item'>${word.word}</span>`;
    });
    wordListContainer.innerHTML = htmlCode.join("");
  } else {
    wordNotFound = true;
    htmlCode = "No Results Found";
    wordListContainer.innerHTML = htmlCode;
  }
  wordAppBody.style.display = "block";
};
const copyWordList = () => {
  if (!wordNotFound) {
    let words = wordListContainer.textContent.split(" ");
    let filteredWords = words.filter((word) => {
      word.length != 0;
    });
    console.log("Filtered Words:", filteredWords);
    let wordToCopy = filteredWords.join(", ");
    navigator.clipboard.writeText(wordToCopy);
    console.log("Copied Words:", words);
  } else {
    console.log("Nothing to Copy");
  }
};
copyBtn.addEventListener("click", copyWordList);
