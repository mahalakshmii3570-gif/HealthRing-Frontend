import {
  createContext,
  useContext,
  useState,
} from "react";

const PatientContext = createContext();

export function PatientProvider({ children }) {
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: "Maha Lakshmi",
      age: 22,
      bloodGroup: "O+",
      score: "92%",
      heart: "78 BPM",
      spo2: "98%",
      status: "Stable",
    },
    {
      id: 2,
      name: "Arun Kumar",
      age: 45,
      bloodGroup: "A+",
      score: "68%",
      heart: "110 BPM",
      spo2: "92%",
      status: "Warning",
    },
    {
      id: 3,
      name: "Priya Sharma",
      age: 31,
      bloodGroup: "B+",
      score: "95%",
      heart: "74 BPM",
      spo2: "99%",
      status: "Stable",
    },
  ]);

  const addPatient = (patient) => {
    setPatients((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        ...patient,
      },
    ]);
  };

  return (
    <PatientContext.Provider
      value={{
        patients,
        addPatient,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
}

export function usePatients() {
  return useContext(PatientContext);
}