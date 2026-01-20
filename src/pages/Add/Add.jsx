import React, { useRef, useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'

import axios from 'axios'
import { toast } from 'react-toastify'
const Add = ({url}) => {

  

  const [image,setImage] = useState(false);
  

  const [data,setData] = useState({
    name:"",
    description:"",
    price:"",
    category:"Salade"
  })

  const onChangeHandler = (event) =>{
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }

  const onSubmitHandler = async (event) =>{
    event.preventDefault();
    const fromData = new FormData();
    fromData.append("name",data.name)
    fromData.append("description",data.description)
    fromData.append("price",Number(data.price))
    fromData.append("category",data.category)
    fromData.append("image",image)
    const response = await axios.post(`${url}/api/food/add`,fromData)
    
    if(response.data.success){
     
  setData({
    name: "",
    description: "",
    price: "",
    category: "Salade"
  });
  setImage(false);
  toast.success(response.data.message)
}
    else{
        toast.error(response.data.message)
    }
  }


  // useEffect(()=>{
  //   console.log(data);
    
  // },[data])

  return (
    <div className='add'>
      <form className='flex-col' onSubmit={onSubmitHandler}>
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img src={ image?URL.createObjectURL(image) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e)=> setImage(e.target.files[0])} type="file" id='image'required hidden  />
        </div>
        <div className="add-product-name flex-col">
          <p>Product Name</p>
          <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Type here...' />
        </div>
        <div className="add-product-description flex-col">
          <p>Product description</p>
          <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='Right Content here' required ></textarea>
        </div>
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Product Category</p>
            <select onChange={onChangeHandler} value={data.category} name="category" >
              <option value="Salad">Salad</option>
              <option value="Role">Role</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>
          <div className="add-price flex-col">
              <p>Product price</p>
              <input onChange={onChangeHandler} value={data.price} type="Number" name='price' placeholder='$20' />
          </div>
        </div>
        <button type='submit' className='add-btn'>ADD</button>
      </form>
    </div>
  )
}

export default Add;



// const Add = () => {
//   const url = "http://localhost:4000";

//   const fileInputRef = useRef(null);

//   const [image, setImage] = useState(false);

//   const [data, setData] = useState({
//     name: "",
//     description: "",
//     price: "",
//     category: "Salade"
//   });

//   const onChangeHandler = (event) => {
//     const { name, value } = event.target;
//     setData((prev) => ({ ...prev, [name]: value }));
//   };

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     const formData = new FormData();
//     formData.append("name", data.name);
//     formData.append("description", data.description);
//     formData.append("price", Number(data.price));
//     formData.append("category", data.category);
//     formData.append("image", image);

//     const response = await axios.post(`${url}/api/food/add`, formData);

//     if (response.data.success) {
//       // 🔥 reset all fields
//       setData({
//         name: "",
//         description: "",
//         price: "",
//         category: "Salade"
//       });

//       setImage(false);

//       // 🔥 Clear file input
//       fileInputRef.current.value = "";
//     }
//   };

//   return (
//     <div className="add">
//       <form className="flex-col" onSubmit={onSubmitHandler}>
//         <div className="add-img-upload flex-col">
//           <p>Upload Image</p>
//           <label htmlFor="image">
//             <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="" />
//           </label>

//           {/* 🔥 Add ref here */}
//           <input
//             ref={fileInputRef}
//             onChange={(e) => setImage(e.target.files[0])}
//             type="file"
//             id="image"
//             hidden
//           />
//         </div>

//         {/* other fields remain same */}
//       </form>
//     </div>
//   );
// };
