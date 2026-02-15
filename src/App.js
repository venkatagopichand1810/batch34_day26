

function App() {

   const products = [
    {id: 101, name: "Laptop", price: 55000},
    {id: 102, name: "mobile", price: 65000},
    {id: 105, name: "desktop", price: 78000}
   ]

    return (
        <ul>
           {products.map(product => (
            <div key={product.id}>
                <h3>{product.name} <mark>{product.price}</mark></h3>
                
            </div>
           ))}
        </ul>
    )

}

export default App







// function App() {

//     const mobiles = ["LG", "Oppo", "Samsung"];

//     return (
//         <ul>
//             {mobiles.map(mobile => (
//                 <li key={mobile}>{mobile}</li>
//             ))}
//         </ul>
//     )

// }

// export default App

// to have to unqiue id when we are accessing the array, object elements

// when we update, insert, delete, add..react will not recognize without the key prop(unique) 
// and it will give the wrong results when 
// we work with crud operations and it will reduce the performance of the application 