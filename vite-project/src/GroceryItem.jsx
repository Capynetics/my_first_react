
function GroceryItem({ item, onToggle, onDelete }) {
  return (
    <div className="container">
      <div className="row align-items-center">
      <div className="col-auto">
        <input
        type="checkbox"
        checked={item.checked}
        onChange={() => onToggle(item.id)}
        style={{ marginTop: "0.25rem" }}
        />
      </div>
      <div className="col">
        <p className="mb-0">{item.name}</p>
      </div>
      <div className="col-auto">
        <button className="btn btn-danger" onClick={() => onDelete(item.id)}>Delete <i className="bi bi-trash"></i></button>
      </div>
      </div>
    </div>
    )
}

export default GroceryItem