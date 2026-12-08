// original code from https://github.com/severinbunse/Javascript-2026-examples/blob/main/2026-11-05-localstorage/list-of-words/index.html
// understanding local storage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage 
// expanded and modified by me for "daily use website" project.

const wordInput = document.querySelector('#wordInput');
    const addButton = document.querySelector('#addButton');
    const list = document.querySelector('#list');
    let wordsArray = [];  
  
    function addWordToList(word) { 
        const newListItem = document.createElement('li');
        newListItem.textContent = word;
        list.append(newListItem);
    }

    addButton.addEventListener('click', function() {
        wordsArray.push(wordInput.value); 
        addWordToList(wordInput.value);
        localStorage.setItem('savedWordsList', JSON.stringify(wordsArray)); 
        wordInput.value = '';  
    });

    const savedJSON = localStorage.getItem('savedWordsList');

    if (savedJSON) { 
        wordsArray = JSON.parse(savedJSON);   

        wordsArray.forEach(function(savedWord) { 
            addWordToList(savedWord);
        });
    }

const today = new Date();
  document.getElementById('date').textContent = today.toLocaleDateString();
//   https://www.youtube.com/watch?v=xaU6LeEZ4Uk
