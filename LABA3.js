function makeRequest(url, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        callback(null, JSON.parse(xhr.responseText));
      } else {
        callback(new Error(`Request failed with status ${xhr.status}`), null);
      }
    }
  };
  xhr.send();
}

function fetchWithPromise(url) {
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    });
}

function getPostsSortedByTitleLength(callback) {
  makeRequest('https://jsonplaceholder.typicode.com/posts', (error, posts) => {
    if (error) {
      callback(error, null);
      return;
    }
    const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
    callback(null, sortedPosts);
  });
}

function getCommentsSortedByName(callback) {
  makeRequest('https://jsonplaceholder.typicode.com/comments', (error, comments) => {
    if (error) {
      callback(error, null);
      return;
    }
    const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
    callback(null, sortedComments);
  });
}

function getUsersWithSelectedFields() {
  return fetchWithPromise('https://jsonplaceholder.typicode.com/users')
    .then(users => {
      return users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
      }));
    });
}

function getTodosWithCompletedFalse() {
  return fetchWithPromise('https://jsonplaceholder.typicode.com/todos')
    .then(todos => {
      return todos.filter(todo => !todo.completed);
    });
}

async function getPostsSortedByTitleLengthAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const posts = await response.json();
    return posts.sort((a, b) => b.title.length - a.title.length);
  } catch (error) {
    throw error;
  }
}

async function getCommentsSortedByNameAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/comments');
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const comments = await response.json();
    return comments.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    throw error;
  }
}

async function getUsersWithSelectedFieldsAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const users = await response.json();
    return users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
  } catch (error) {
    throw error;
  }
}

async function getTodosWithCompletedFalseAsync() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const todos = await response.json();
    return todos.filter(todo => !todo.completed);
  } catch (error) {
    throw error;
  }
}

function demonstrateCallbacks() {
  console.log('=== Callbacks Demo ===');
  
  getPostsSortedByTitleLength((error, posts) => {
    if (error) {
      console.error('Error getting posts:', error);
      return;
    }
    console.log('Posts sorted by title length:', posts.slice(0, 3));
  });
  
  getCommentsSortedByName((error, comments) => {
    if (error) {
      console.error('Error getting comments:', error);
      return;
    }
    console.log('Comments sorted by name:', comments.slice(0, 3));
  });
}

function demonstratePromises() {
  console.log('=== Promises Demo ===');
  
  getUsersWithSelectedFields()
    .then(users => {
      console.log('Users with selected fields:', users.slice(0, 3));
    })
    .catch(error => {
      console.error('Error getting users:', error);
    });
  
  getTodosWithCompletedFalse()
    .then(todos => {
      console.log('Todos with completed false:', todos.slice(0, 3));
    })
    .catch(error => {
      console.error('Error getting todos:', error);
    });
}

async function demonstrateAsyncAwait() {
  console.log('=== Async/Await Demo ===');
  
  try {
    const posts = await getPostsSortedByTitleLengthAsync();
    console.log('Posts sorted by title length (async):', posts.slice(0, 3));
    
    const comments = await getCommentsSortedByNameAsync();
    console.log('Comments sorted by name (async):', comments.slice(0, 3));
    
    const users = await getUsersWithSelectedFieldsAsync();
    console.log('Users with selected fields (async):', users.slice(0, 3));
    
    const todos = await getTodosWithCompletedFalseAsync();
    console.log('Todos with completed false (async):', todos.slice(0, 3));
  } catch (error) {
    console.error('Error in async/await demo:', error);
  }
}

async function runAllDemonstrations() {
  demonstrateCallbacks();
  
  setTimeout(() => {
    demonstratePromises();
    
    setTimeout(() => {
      demonstrateAsyncAwait();
    }, 1000);
  }, 1000);
}

runAllDemonstrations();
