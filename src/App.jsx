import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book,setBook]=useState([]);
  useEffect(()=> {
    
   const fetchData = async () => {
      try {
        const response = await fetch('https://bug-free-fortnight-jjq6xx6rjpqxh5xw9-5000.app.github.dev/books');
        // Check if the request was successful
        if (!response.ok) {
          throw new Error(`HTTP error: Status ${response.status}`);
        }

        const result = await response.json();
        setBook(result.books);
      } catch (err) {
        console.log(err.message);
      } finally {
        //setIsLoading(false); // Ensure loading is false whether success or failure
      }
    };

  fetchData();
  
  },[]);
  const bookList = book.map(b => (
    <div key={b.id} className="book-card">
      <div className="book-image-container">
        <img src={b.image_url} alt={b.title} className="book-image" />
        <div className="book-overlay">
          <button className="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
      <div className="book-info">
        <h3 className="book-title">{b.title}</h3>
        <p className="book-author">{b.author}</p>
        <p className="book-price">${b.price}</p>
      </div>
    </div>
  ));
  
  return (
    <div className="app-container">
      <div className="header-section">
        <h1 className="main-title">📚 Anime E-Book Store</h1>
        <p className="subtitle">Discover Amazing Stories</p>
      </div>
      <div className="books-grid">
        {bookList}
      </div>
    </div>
  );
}

export default App;