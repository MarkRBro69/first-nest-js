console.log('Hello from script!');

// fetch('http://localhost:3000/comments', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     text: 'Привет, это мой second комментарий2!',
//   }),
// })
//   .then(res => res.json())
//   .then(data => console.log(data));

fetch('http://localhost:3000/comments', {
  method: 'GET',
  headers: { 'Content-Type': 'application/json' },
})
  .then((res) => res.json())
  .then((data) => console.log(data));
