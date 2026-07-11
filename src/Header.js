
import { useState } from 'react';
import { FaTrashAlt, FaPlusCircle ,Fasearch } from 'react-icons/fa';
import confetti from 'canvas-confetti';

const Header = (props) => {
   const [name, setname] = useState('Dhuryodhana');
   const [count, setCount] = useState(0);
   const [items, setitems] = useState([
     { id: 'id1', checked: false, item: 'item1' },
     { id: 'id2', checked: false, item: 'item2' }
   ]);

   const [newitem, setnewitem] = useState('');
   const [search, setsearch] = useState('');
   
   
   const [showSuccess, setShowSuccess] = useState(false);

   const handlecheck = (id) => {
     const listItems = items.map((item) => 
       item.id === id ? { ...item, checked: !item.checked } : item
     );
     setitems(listItems);
   };

   const handledelete = (id) => {
     setitems(items.filter(item => item.id !== id));
   };

   const addItem = (itemText) => {
     const id = `id${items.length + 1}`; 
     const myNewItem = { id, checked: false, item: itemText };
     setitems([...items, myNewItem]);

     
     confetti({
       particleCount: 100,
       spread: 70,
       origin: { y: 0.6 }
     });

    
     setShowSuccess(true);
     setTimeout(() => {
       setShowSuccess(false);
     }, 2500);
   };
   const handlesubmit = (e) => {
     e.preventDefault();
     if (!newitem) return; 
     addItem(newitem);
     setnewitem(''); 
   };
   return (
     <main>
      <div className="card"> 
       <header>
         <h1>{props.title}</h1>
       </header>
       {showSuccess && (
         <div className="success-box">
           🎉 Item Added Successfully!
         </div>
       )}
       <form className='searchForm' onSubmit={(e) => e.preventDefault()}>
         <label htmlFor='search' style={{ color: '#295da5' }}>Search</label>
         <input
           id='search'
           type='text'
           role='searchbox'
           placeholder='Search Items...'
           value={search}
           onChange={(e) => setsearch(e.target.value)}
         />
       </form>
       <form className='addForm' onSubmit={handlesubmit}>
           <label htmlFor='additem' style={{ color: '#295da5' }}>Add Item</label>
           <input 
             autoFocus 
             id='additem'
             type='text'
             placeholder='Add Item'
             required
             value={newitem}
             onChange={(e) => setnewitem(e.target.value)} 
           />
           <button type="submit" style={{ cursor: 'pointer' }}>
             <FaPlusCircle />
           </button>
       </form>

       <ul>
         {items
           .filter(item => (item.item).toLowerCase().includes(search.toLowerCase()))
           .map((item) => (
              <li className="item" key={item.id}> 
                <input 
                  type="checkbox" 
                  checked={item.checked} 
                  onChange={() => handlecheck(item.id)} 
                />
                <label style={item.checked ? { textDecoration: 'line-through' } : null}>
                  {item.item}
                </label>
                <FaTrashAlt role="button" onClick={() => handledelete(item.id)} />
              </li>
         ))}
       </ul>
       </div>
     </main>
   );
};

Header.defaultProps = {
  title: "Default Groceries"
};

export default Header;
