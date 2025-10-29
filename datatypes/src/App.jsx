function App() {
  let name = "sampada";
  let num = 12;
  var boolean = true;
  var def = undefined;
  var nl = null;
  var arr = ["hyderabad", 45, false, undefined, null, 7890];
  var obj = { name: "sravanthi", age: 23, place: "bangalore" };

  return (
    <section>
      <h1>hi her name is {name}</h1>
      <ul>
        <li>{num}</li>
        <li>{String(boolean)}</li>
        <li>{String(def)}</li>
        <li>{String(nl)}</li>
      </ul>

      <div>
        <p>here are the details {arr}</p>
        <p>
          the name is {obj.name}, age is {obj.age}, place is {obj.place}
        </p>
      </div>
    </section>
  );
}

export default App;
