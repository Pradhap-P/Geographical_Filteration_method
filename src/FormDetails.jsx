import moment from "moment";
import { createContext, useState } from "react";
import CardCollection from "./CardCollection";

export const mainContext2 = createContext();

function FormDetails() {
  const gender = ["Male", "Female", "Others"];
  const languagess = ["Tamil", "English", "Telugu", "Malayalam"];

  const [userDetails, setUserDetails] = useState({
    name: "",
    mobile: "",
    email: "",
    dateOfBirth: "",
    editIndex: null,
  });

  const [photo, setPhoto] = useState("");
  const [filekey, setFileKey] = useState(Date.now());
  const [selectValue, setSelectValue] = useState("");
  const [languages, setLanguages] = useState([]);
  const [cancel, setCancel] = useState("none");
  const [data, setData] = useState([]);

  const handleImage = (e) => {
    if (e.target.files[0]) {
      setPhoto(URL.createObjectURL(e.target.files[0]));
    } else {
      setPhoto("");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prev) => ({
      ...prev,
      [name]:
        name === "dateOfBirth"
          ? moment(value, "YYYY-MM-DD").format("YYYY-MM-DD")
          : value,
    }));
  };

  const handleLanguageChange = (event) => {
    const { value, checked } = event.target;
    setLanguages((prev) =>
      checked ? [...prev, value] : prev.filter((lang) => lang !== value),
    );
  };

  const handleSubmit = () => {
    let nameRegex = /^[a-zA-Z]{2,30}$/;
    let mobileRegex = /^\d{10}$/;
    let emailRegex = /^[a-zA-Z0-9.-_]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!userDetails.name) return alert("Please Enter Your Name");
    if (!nameRegex.test(userDetails.name))
      return alert("Please Enter The Valid Name");

    if (!userDetails.mobile) return alert("Please Enter Your Mobile Number");
    if (!mobileRegex.test(userDetails.mobile))
      return alert("Please Enter Your Valid Number");

    if (!userDetails.email) return alert("Please Enter Your Email Id");
    if (!emailRegex.test(userDetails.email))
      return alert("Please Enter Your Valid Email Id");

    if (!userDetails.dateOfBirth)
      return alert("Please Enter Your Date Of Birth");

    if (!gender) return alert("Please Select Your Gender");

    if (languages.length === 0)
      return alert("Please Select Your Knowning Language");

    if (!photo) return alert("Please Select Your Photo");

    if (userDetails.editIndex !== null) {
      let Update = data.map((el, index) =>
        index === userDetails.editIndex
          ? {
              name: userDetails.name,
              mobile: userDetails.mobile,
              email: userDetails.email,
              dateOfBirth: moment(userDetails.dateOfBirth).format(
                "DD MMMM YYYY",
              ),
              gender: selectValue,
              languages: [...languages],
              photo: photo,
            }
          : el,
      );
      setData(Update);
    } else {
      setData([
        ...data,
        {
          name: userDetails.name,
          mobile: userDetails.mobile,
          email: userDetails.email,
          dateOfBirth: moment(userDetails.dateOfBirth).format("DD MMMM YYYY"),
          gender: selectValue,
          languages: [...languages],
          photo: photo,
        },
      ]);
    }

    setUserDetails({
      name: "",
      mobile: "",
      email: "",
      dateOfBirth: "",
      editIndex: null,
    });

    setSelectValue("");
    setLanguages([]);
    setFileKey(Date.now());
  };

  return (
    <mainContext2.Provider
      value={{
        userDetails,
        setUserDetails,
        setSelectValue,
        setLanguages,
        setFileKey,
        data,
        setData,
        setCancel,
      }}
    >
      <div className="main-wrapper">
        <div className="form-card">
          <h1 className="form-title">Application Form</h1>

          <div className="form-group">
            <div>Name :</div>
            <input
              type="text"
              value={userDetails.name}
              name="name"
              className="form-input"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <div>Mobile Number :</div>
            <input
              type="text"
              value={userDetails.mobile}
              maxLength={10}
              name="mobile"
              className="form-input"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <div>Email Id :</div>
            <input
              type="email"
              value={userDetails.email}
              name="email"
              className="form-input"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <div>Date Of Birth :</div>
            <input
              type="date"
              name="dateOfBirth"
              value={userDetails.dateOfBirth}
              className="form-input"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <div>Select Your Gender :</div>
            <div className="radio-group">
              {gender.map((el) => (
                <div key={el}>
                  <input
                    id={el}
                    type="radio"
                    name="gender"
                    value={el}
                    checked={selectValue === el}
                    onChange={(e) => setSelectValue(e.target.value)}
                  />
                  <label htmlFor={el}>{el}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <div>Select Your Languages :</div>
            <div className="checkbox-group">
              {languagess.map((element) => (
                <div key={element}>
                  <input
                  id={element}
                    type="checkbox"
                    value={element}
                    checked={languages.includes(element)}
                    onChange={handleLanguageChange}
                  />
                  <label htmlFor={element}>{element}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <div>Select Your Photo :</div>
            <input
              type="file"
              accept=".jpg, .jpeg, .png"
              key={filekey}
              className="file-input"
              onChange={handleImage}
            />
          </div>

          <div className="button-group">
            <button className="submit-btn" onClick={handleSubmit}>
              {userDetails.editIndex !== null ? "Update" : "Submit"}
            </button>
          </div>
        </div>
      </div>

      <CardCollection />
    </mainContext2.Provider>
  );
}

export default FormDetails;
