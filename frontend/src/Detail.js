import React from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "./Sidebar";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";


const Details = () => {
  const { id } = useParams(); // 👈 gets id from URL

  const selectedDuration = useSelector(
    (state) => state.duration.selectedDuration
  );

  const { startDate, endDate } = useSelector(
    (state) => state.dateRange
  );

  return (
    <div>
      
      <h2>Details Page</h2>
      <h3>ID: {id}</h3>
      <h3>Selected: {selectedDuration}</h3>
      <h3>Selected: { endDate}</h3>
      <h3>Selected: { startDate}</h3>
      <StudentForm />
      <StudentList />



    </div>
  );
};

export default Details;