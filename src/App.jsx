import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import { icons } from "./icons";

const Collection = [
  {
    State: "TamilNadu",
    Districts: "Perambalur",
    Branches: ["Branch 01", "Branch 02", "Branch 03"],
  },
  {
    State: "TamilNadu",
    Districts: "Chennai",
    Branches: ["Branch 201", "Branch 202", "Branch 203"],
  },
  {
    State: "TamilNadu",
    Districts: "Coimbatore",
    Branches: ["Branch 301", "Branch 302", "Branch 303"],
  },
  {
    State: "TamilNadu",
    Districts: "Thenni",
    Branches: ["Branch 0301", "Branch 0302", "Branch 0303", "Branch 0304"],
  },
  {
    State: "Kerala",
    Districts: "Thiruvananthapuram",
    Branches: ["Branch 001", "Branch 002", "Branch 003"],
  },
  {
    State: "Kerala",
    Districts: "Kochin",
    Branches: ["Branch 2001", "Branch 2002", "Branch 2003", "Branch 2004"],
  },
  {
    State: "Kerala",
    Districts: "Ernakulam",
    Branches: ["Branch 3001", "Branch 3002", "Branch 3003"],
  },
  {
    State: "Kerala",
    Districts: "Kottayam",
    Branches: ["Branch 23001", "Branch 23002", "Branch 23003", "Branch 23004"],
  },
  {
    State: "karnataka",
    Districts: "Mysuru",
    Branches: ["Branch 1101", "Branch 1102", "Branch 1103"],
  },
  {
    State: "karnataka",
    Districts: "Bengaluru",
    Branches: ["Branch 2101", "Branch 2102", "Branch 2103"],
  },
  {
    State: "karnataka",
    Districts: "Koppal",
    Branches: ["Branch 3101", "Branch 3102", "Branch 3103"],
  },
];

function CheckBox() {
  const [show, setShow] = useState(false);
  const [rotate, setRotate] = useState(false);
  const [hide, setHide] = useState(false);
  const [border, setBorder] = useState("");
  const [border2, setBorder2] = useState("");
  const [selectedState ] = useState(0);
  const [districtIndex] = useState(0);
  const [selectedDistrict, setSelectedDistrict] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState([]);
  const [currentDistrict, setCurrentDistrict] = useState("");
  const [data, setData] = useState([]);
  const [edit, setEdit] = useState(false);
  const [tempData, setTempData] = useState([]);
  const [submittedData, setSubmittedData] = useState({});

  const districtRef = useRef({});
  const stateRef = useRef({});
  const allRef = useRef(null);

  const states = [...new Set(Collection.map((item) => item.State))];

  const handleClick = () => {
    setShow(true);
    setRotate(!rotate);
    setEdit(Object.keys(submittedData).length > 0);
    if (border.length > 0) {
      edit === false
        ? handleSelect(states[selectedState])
        : handleSelect(border);
    } else {
      handleSelect(states[selectedState]);
    }
  };
  const handleClose = () => {
    setShow(false);
    setRotate(false);
    setTempData(data);
    setBorder("");
    setBorder2("");
  };
  const handleChoose = (stateName) => {
    setBorder(stateName);
  };
  const handleChoose2 = (districtName) => {
    setBorder2(districtName);
  };

  const handleSelect = (stateName, index) => {
    const filterDistricts = Collection.filter(
      (item) => item.State === stateName
    ).map((item) => item.Districts);
    setSelectedDistrict(filterDistricts);
    if (border2.length > 0) {
      edit === false
        ? handleSelect2(filterDistricts[districtIndex])
        : handleSelect2(border2);
    } else {
      handleSelect2(filterDistricts[districtIndex]);
    }
  };

  const handleSelect2 = (districtName, i) => {
    setCurrentDistrict(districtName);
    const filterBranches = Collection.filter(
      (item) => item.Districts === districtName
    );
    if (filterBranches.length > 0) {
      setSelectedBranch(filterBranches.flatMap((item) => item.Branches));
    } else {
      setSelectedBranch([]);
    }
  };

  const handleCheckBox = (e) => {
    const { checked, value } = e.target;
    if (checked) {
      setTempData((prev) => [...prev, value]);
    } else {
      setTempData((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleSelectAll = (e) => {
    const { checked } = e.target;
    setTempData((prev) => {
      const updated = selectedBranch.filter((branch) => !prev.includes(branch));
      return checked
        ? [...prev, ...updated]
        : prev.filter((branch) => !selectedBranch.includes(branch));
    });
  };

  const handleDistrictCheck = (districtName, checked) => {
    const branches =
      Collection.find((item) => item.Districts === districtName)?.Branches ||
      [];

    setTempData((prev) =>
      checked
        ? [...new Set([...prev, ...branches])]
        : prev.filter((branch) => !branches.includes(branch))
    );
  };

  const handleStateCheck = (stateName, checked) => {
    const branches = Collection.filter(
      (item) => item.State === stateName
    ).flatMap((item) => item.Branches);

    setTempData((prev) =>
      checked
        ? [...new Set([...prev, ...branches])]
        : prev.filter((branch) => !branches.includes(branch))
    );
  };

  const getGroupedSelections = (data) => {
    const grouped = {};
    Collection.forEach(({ State, Districts, Branches }) => {
      const selectedBranches = Branches.filter((b) => data.includes(b));
      if (selectedBranches.length > 0) {
        if (!grouped[State]) {
          grouped[State] = {};
        }
        grouped[State][Districts] = selectedBranches;
      }
    });
    return grouped;
  };

  const getSelectedDistrict = (data) => {
    const selectedSts = [];

    Collection.forEach(({ Districts, Branches }) => {
      const group = Branches.some((b) => data.includes(b));
      if (group) {
        selectedSts.push(Districts);
      }
    });
    return selectedSts;
  };

  const getSelectedDistrictCount = (stateName, currentData) => {
    const stateDistrict = Collection.filter((item) => item.State === stateName);
    return stateDistrict.filter((item) =>
      item.Branches.some((branch) => currentData.includes(branch))
    ).length;
  };
  const getDistrictCount = (stateName) => {
    const disCount = Collection.filter((item) => item.State === stateName).map(
      (item) => item.Districts
    );
    const uniqueCount = [...new Set(disCount)];
    return uniqueCount.length;
  };
  const getBranchCount = (districtName) => {
    const branchCount = Collection.filter(
      (item) => item.Districts === districtName
    ).flatMap((item) => item.Branches);
    const uniqueBranchCount = [...new Set(branchCount)];
    return uniqueBranchCount.length;
  };
  const getSelectedBranchCount = (districtName, currentData) => {
    const districtbranch =
      Collection.find((item) => item.Districts === districtName)?.Branches ||
      [];
    return districtbranch.filter((branch) => currentData.includes(branch))
      .length;
  };
  useEffect(() => {
    selectedDistrict.forEach((district) => {
      const ref = districtRef.current[district];
      if (!ref) return;

      const branches =
        Collection.find((item) => item.Districts === district)?.Branches || [];
      const selected = branches.filter((branch) => tempData.includes(branch));

      ref.checked = selected.length === branches.length;
      ref.indeterminate =
        selected.length > 0 && selected.length < branches.length;
    });

    if (allRef.current && currentDistrict) {
      const branches =
        Collection.find((item) => item.Districts === currentDistrict)
          ?.Branches || [];
      const selected = branches.filter((branch) => tempData.includes(branch));

      allRef.current.checked = selected.length === branches.length;
      allRef.current.indeterminate =
        selected.length > 0 && selected.length < branches.length;
    }

    states.forEach((state) => {
      const ref = stateRef.current[state];
      if (!ref) return;
      const branches = Collection.filter(
        (item) => item.State === state
      ).flatMap((item) => item.Branches);
      const selected = branches.filter((branch) => tempData.includes(branch));
      ref.checked = selected.length === branches.length;
      ref.indeterminate =
        selected.length > 0 && selected.length < branches.length;
    });
  }, [tempData, selectedBranch, selectedDistrict, currentDistrict]);

  const groupedSelections = getGroupedSelections(data);
  const groupedDistrict = getSelectedDistrict(data);
  const stateStore = Object.keys(groupedSelections).length;

  const handleSubmit = () => {
    const currentSelections = getGroupedSelections(tempData);
    setSubmittedData(currentSelections);
    setData(tempData);
    setShow(false);
    setRotate(false);
    setHide(true);
    setEdit(true);
    setBorder("");
    setBorder2("");
  };
  const handleDelete = (branchName, stateName, district) => {
    setData((prev) => prev.filter((item) => item !== branchName));
    setTempData((prev) => prev.filter((item) => item !== branchName));
    const updatedSubmittedData = { ...submittedData };
    Object.keys(updatedSubmittedData).forEach((state) => {
      if (updatedSubmittedData[state]) {
        Object.keys(updatedSubmittedData[state]).forEach((districts) => {
          if (updatedSubmittedData[state][districts]) {
            updatedSubmittedData[state][districts] = updatedSubmittedData[
              state
            ][districts].filter((branch) => branch !== branchName);
            if (updatedSubmittedData[state][districts].length === 0) {
              delete updatedSubmittedData[state][districts];
            }
          }
        });
        if (Object.keys(updatedSubmittedData[state]).length === 0) {
          delete updatedSubmittedData[state];
        }
      }
    });
    setSubmittedData(updatedSubmittedData);
    handleSelect(stateName);
    setBorder(stateName);
    handleSelect2(district);
    setBorder2(district);
  };

  return (
    <>
      <div className="mainall">
        <div className="main">
          <div className="geo">Geography</div>
          <button className="button" onClick={handleClick}>
            {edit ? "Modify" : "Select"}
          </button>
          <div className="collect">
            {stateStore} States/ {groupedDistrict.length} Districts /{" "}
            {data.length} Branches
          </div>
        </div>
        <div
          style={{
            display: hide === false ? "none" : "block",
            marginLeft: "30px",
            paddingBottom: "20px",
          }}
        >
          {Object.entries(submittedData).map(([state, districts]) => (
            <div>
              <div
                key={state}
                style={{
                  display: "flex",
                  alignItems: "start",
                  gap: "8px",
                  marginBottom: "10px",
                }}
              >
                <div className="tag1">{state}</div>
                <div>
                  {Object.entries(districts).map(([district, branches]) => (
                    <div className="dis" key={district}>
                      <div className="tag">{district}</div>
                      <div className="branch10">
                        {branches.map((branch, index) => (
                          <div key={branch} className="details">
                            <p className="el">{branch}</p>
                            <img
                              onClick={() =>
                                handleDelete(branch, state, district)
                              }
                              src={icons.delete}
                              alt=""
                              className="trash"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <hr className="line" />
            </div>
          ))}
        </div>
      </div>
      {show && (
        <div className="main-model">
          <div className="data">
            <div className="model2">
              <div className="geo">Geography</div>
              <div className="main-con">
                <div className="container">
                  <div className="con100">
                    <div className="s-d">
                      {Object.keys(getGroupedSelections(tempData)).length}{" "}
                      States/ {getSelectedDistrict(tempData).length} Districts /{" "}
                      {tempData.length} Branches
                    </div>
                    <div className="img-contain" onClick={handleClick}>
                      <a
                        style={{
                          fontSize: "14px",
                          fontWeight: "500",
                          color: "#0B99FF",
                          textDecoration: "none",
                        }}
                        href="#"
                      >
                        {rotate ? "show" : "Hide"}
                      </a>
                      <img
                        src={icons.arrow}
                        alt="arrow"
                        className="delete"
                        style={{
                          transform: rotate ? "rotate(0deg)" : "rotate(180deg)",
                          transition: "all 0.3s",
                        }}
                      />
                    </div>
                  </div>
                  <div
                    // className="cardfor"
                    className={rotate ? "cardfor0" : "cardfor"}
                    // style={{ display: rotate ? "none" : "block" }}
                  >
                    {Object.entries(getGroupedSelections(tempData)).map(
                      ([state, districts]) => (
                        <div
                          key={state}
                          style={{
                            display: "flex",
                            alignItems: "start",
                            gap: "8px",
                          }}
                        >
                          <div className="tag1">{state}</div>
                          <div>
                            {Object.entries(districts).map(
                              ([district, branches]) => (
                                <div className="dis" key={district}>
                                  <div className="tag">{district}</div>
                                  <div className="branch10">
                                    {branches.map((branch) => (
                                      <div key={branch} className="details">
                                        <p className="el">{branch}</p>
                                        <img
                                          onClick={() =>
                                            handleDelete(
                                              branch,
                                              state,
                                              district
                                            )
                                          }
                                          src={icons.delete}
                                          alt=""
                                          className="trash"
                                        />
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
              <div className="box-container">
                <div className="common">
                  <div className="sts">
                    STATES( {Object.keys(getGroupedSelections(tempData)).length}
                    ):
                  </div>
                  <div className="box-height">
                    {states.map((stateName, i) => (
                      <div
                        className={border === stateName ? "not" : "change"}
                        onClick={() => {
                          handleChoose(stateName, i);
                          handleSelect(stateName, i);
                        }}
                        key={stateName}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "15px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <input
                            type="checkbox"
                            value={stateName}
                            ref={(ref) => (stateRef.current[stateName] = ref)}
                            onChange={(e) => {
                              handleStateCheck(stateName, e.target.checked);
                              handleSelect(stateName, i);
                            }}
                          />
                          <label
                            style={{
                              fontSize: "16px",
                              fontWeight: "500",
                              color: "#30333B",
                            }}
                          >
                            {stateName}
                          </label>
                          <div className="store">
                            {getSelectedDistrictCount(stateName, tempData)}/
                            {getDistrictCount(stateName)}
                          </div>
                        </div>
                        <img
                          src={icons.sideArrow}
                          alt="arrow"
                          className="arr"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="common">
                  <div className="sts">
                    DISTRICTS({getSelectedDistrict(tempData).length}):
                  </div>
                  <div className="box-height">
                    {selectedDistrict.map((districtName, i) => (
                      <div
                        onClick={() => {
                          handleSelect2(districtName, i);
                          handleChoose2(districtName);
                        }}
                        className={border2 === districtName ? "not" : "change"}
                        key={districtName}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "14px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <input
                            type="checkbox"
                            ref={(ref) =>
                              (districtRef.current[districtName] = ref)
                            }
                            onChange={(e) => {
                              handleDistrictCheck(
                                districtName,
                                e.target.checked
                              );
                              handleSelect2(districtName, i);
                            }}
                          />
                          <label
                            style={{
                              fontSize: "16px",
                              fontWeight: "500",
                              color: "#30333B",
                            }}
                          >
                            {districtName}
                          </label>
                          <div className="store">
                            {getSelectedBranchCount(districtName, tempData)}/
                            {getBranchCount(districtName)}
                          </div>
                        </div>
                        <img
                          src={icons.sideArrow}
                          alt="arrow"
                          className="arr"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="common">
                  <div className="sts">Branches({tempData.length}):</div>
                  <div className="box-height">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "14px",
                      }}
                    >
                      <input
                        type="checkbox"
                        id="all"
                        ref={allRef}
                        onChange={handleSelectAll}
                      />
                      <label htmlFor="all">Select All</label>
                    </div>
                    {selectedBranch.map((branchName) => (
                      <div
                        key={branchName}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "14px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <input
                            id={branchName}
                            type="checkbox"
                            value={branchName}
                            onChange={handleCheckBox}
                            checked={tempData.includes(branchName)}
                          />
                          <label
                            htmlFor={branchName}
                            style={{
                              fontSize: "16px",
                              fontWeight: "500",
                              color: "#30333B",
                            }}
                          >
                            {branchName}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <hr className="line" />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  justifyContent: "flex-end",
                }}
              >
                <button className="oc" onClick={handleClose}>
                  Close
                </button>
                <button className="oc1" onClick={handleSubmit}>
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default CheckBox;