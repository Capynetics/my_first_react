import { useState } from 'react'
import Title from './Title'
import GroceryItem from './GroceryItem'

const groceries = []
const defaultGroceries = [
  { id: 1, name: 'Milk', checked: true },
  { id: 2, name: 'Bread', checked: false },
  { id: 3, name: 'Eggs', checked: false },
]

const storedItems = localStorage.getItem('groceries')
if (storedItems) {
  try {
    const parsedItems = JSON.parse(storedItems)
    if (Array.isArray(parsedItems) && parsedItems.length > 0) {
      groceries.push(...parsedItems)
    } else {
      groceries.push(...defaultGroceries)
      localStorage.setItem('groceries', JSON.stringify(groceries))
    }
  } catch {
    groceries.push(...defaultGroceries)
    localStorage.setItem('groceries', JSON.stringify(groceries))
  }
} else {
  groceries.push(...defaultGroceries)
  localStorage.setItem('groceries', JSON.stringify(groceries))
}

function App() {
  const [items, setItems] = useState(groceries)
  const [newItemName, setNewItemName] = useState('')

  function addItem() {
    if (newItemName.trim() === '') return
    const newItem = {
      id: Date.now(),
      name: newItemName,
      checked: false,
    }
    setItems((prevItems) => {
      const updatedItems = [...prevItems, newItem]
      localStorage.setItem('groceries', JSON.stringify(updatedItems))
      return updatedItems
    })
    setNewItemName('')
  }

  function changeChecked(id) {
    setItems((prevItems) => {
      const updatedItems = prevItems.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
      localStorage.setItem('groceries', JSON.stringify(updatedItems))
      return updatedItems
    })
  }

  function deleteItem(id) {
    setItems((prevItems) => {
      const updatedItems = prevItems.filter((item) => item.id !== id)
      localStorage.setItem('groceries', JSON.stringify(updatedItems))
      return updatedItems
    })
  }

  return (
    <>     
     <div className="container">
      <Title title="My Grocery List" />
        <input
          type="text"
          placeholder="Add new item..."
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
        />
        <button className="btn btn-primary" onClick={() => addItem()}>Add</button>
      
      {items.length === 0 ? (
        <p>No items in the list.</p>
      ) : (
        items.map((item) => (
          <GroceryItem
            key={item.id}
            item={item}
            onToggle={changeChecked}
            onDelete={deleteItem}
          />
        ))
      )}
      </div>
    </>
  )
}


export default App


