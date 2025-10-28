(function () {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function () {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function () {
    answer.innerHTML = "<>Loading...</p>"
    
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(posts => {
        setTimeout(() => {
        console.log(posts);

        let html = '<ul>';
        posts.forEach(post => {
          html += `<li><strong>${post.title}</strong><br>${post.body}</li>`;
        });
        html += '</ul>';

        answer.innerHTML = html;
      }, 1500);
      })
      .catch(err => {
        console.error(err);
        answer.innerHTML = '<p>Błąd podczas pobierania danych.</p>';
      });
  });

  cw2.addEventListener("click", function () {
    answer.innerHTML = "<p><em>Loading single post...</em></p>";

    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => response.json())
      .then(post => {
        console.log(post);

        let html = `
          <div style="border:1px solid #ccc; padding:10px; border-radius:8px; max-width:600px;">
            <h3>${post.title}</h3>
            <p>${post.body}</p>
          </div>
        `;

        answer.innerHTML = html;
      })
      .catch(err => {
        console.error(err);
        answer.innerHTML = '<p style="color:red;">Nie udało się pobrać posta.</p>';
      });
  });

  cw3.addEventListener("click", function () {
    //TODO
  })

})();
