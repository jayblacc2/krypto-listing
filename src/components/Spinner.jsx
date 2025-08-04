import { ClipLoader } from "react-spinners";

function Spinner({ color = "blue", size = 150 }) {
  return (
    <div>
      <ClipLoader
        color={color}
        size={size}
        cssOverride={override}
        aria-label="loading..."
      />
    </div>
  );
}
const override = {
  display: "block",
  margin: "0 auto 15px auto",
};
export default Spinner;
