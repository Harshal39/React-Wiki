import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap";
import React, { useState, useEffect } from "react";
import './App.css';
import Card from "./components/Card/Card";
import Search from "./components/Search/Search";
import Pagination from "./components/Pagination/Pagination";

function App() {
  let[pageNumber,updatePageNumber] = useState(1); //Current Page Number
  let[search,setSearch] = useState(""); //Search keywords
  
  let api = `https://rickandmortyapi.com/api/character/?page=${pageNumber}&name=${search}`;
  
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
    <Search setSearch={setSearch} updatePageNumber={updatePageNumber}/>
    <div className="container">
      <div className="row">
        Filter Component will be placed here.
        <div className="col-lg-8 col-12">
          <div className="row">
            <Card results={results} />
          </div>
           <Pagination info={info} pageNumber={pageNumber} updatePageNumber={updatePageNumber}/>
        </div>
      </div>
    </div>
   </div>
  );
}

export default App;
