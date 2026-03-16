function NestedButtons() {

  const handleOuterClick = () => {
    alert("Outer container clicked!");
  };

  const handleInnerClick = (e) => {
    e.stopPropagation(); // Stops the click from bubbling up to the outer div
    alert("Inner button clicked!");
  };

  return (
    <div
      onClick={handleOuterClick}
      style={{
        padding: "50px",
        backgroundColor: "lightblue",
        textAlign: "center",
        cursor: "pointer",
        borderRadius: "10px"
      }}
    >
      <p>Outer Container (click me)</p>

      <button
        onClick={handleInnerClick}
        style={{
          padding: "10px 20px",
          backgroundColor: "white",
          border: "2px solid navy",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Inner Button (click me)
      </button>
    </div>
  );
}

export default NestedButtons;