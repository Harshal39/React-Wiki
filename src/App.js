import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap";
import React, { useState, useEffect } from "react";
import './App.css';
import Card from "./components/Card/Card";

function App() {
  let api = `https://rickandmortyapi.com/api/character/?page=1`;

  //Storing Data in variable
  let[fetchedData, updatedFetchedData] = useState([]);

  //Desturcturing info and results from fetched Data
  let{ info, results } = fetchedData;

  //Fetching API
  useEffect(() => {
    (async function(){
      let data = await fetch(api).then((res) => res.json());
      updatedFetchedData(data);
    })();
  },[api]);

  return (
   <div className="App">
    <h1 className="text-center mb-3">Characters</h1>
    <div className="container">
      <div className="row">
        Filter Component will be placed here.
        <div className="col-lg-8 col-12">
          <div className="row">
            <Card results={results} />
          </div>
        </div>
      </div>
    </div>
   </div>
  );
}

export default App;
