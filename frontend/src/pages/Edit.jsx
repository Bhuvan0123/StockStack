import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import "frontend/src/styles/editstyle.css"
import axios from 'axios';
const Edit = () => {
    const {id}=useParams();
    const navigate=useNavigate();
    const [product, setProduct] = useState({
    name: '',
    price: '',
    stockQuantity: ''
    });

    //fetch details of the product
    useEffect(()=>{
        axios.get(`http://localhost:8080/api/products/${id}`)
        .then((res)=>{
            setProduct(res.data);
        }).catch((err)=>{
            console.log(err);
        });
    },[id]);


    // Handle input change
    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8080/api/products/${id}`,product)
        .then(()=>{
            navigate('/home');
        }).catch((err)=>{
            console.log(err);
            alert("The product could not be updated");
        });
    };

    return (

    <div className='Edit' > 
        <header className="Header">Edit Item</header>
        <form onSubmit={handleSubmit}>
        <input
            className="inputText"
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Product Name"
            required
        />
        <input
            className="inputText"
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Product Price"
            min="0"
            step="any"
            required
        />
        <input
            className="inputText"
            type="number"
            name="stockQuantity"
            value={product.stockQuantity}
            onChange={handleChange}
            placeholder="Product Quantity"
            min="0"
            required
        />
        <button type="submit">Update Product</button>
        </form>
    </div>
    );
};

export default Edit;
