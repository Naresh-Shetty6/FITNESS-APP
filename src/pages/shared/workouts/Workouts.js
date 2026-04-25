import React, { useState } from "react";
import { useRole } from "../../../context/RoleContext";
import MainLayout from "../../../layouts/MainLayout";
import RoleBasedAccess from "../../../components/RoleBasedAccess";
import "./Workouts.css";

export default function Workouts() {
  const { userRole, loading } = useRole();
  const [workouts, setWorkouts] = useState([
    {
      id: 1,
      name: "Full Body Strength",
      trainer: "John Doe",
      difficulty: "Intermediate",
      duration: "60 min",
      exercises: 8
    },
    {
      id: 2,
      name: "HIIT Cardio",
      trainer: "Jane Smith",
      difficulty: "Advanced",
      duration: "45 min",
      exercises: 6
    },
    {
      id: 3,
      name: "Yoga & Flexibility",
      trainer: "Mike Johnson",
      difficulty: "Beginner",
      duration: "30 min",
      exercises: 10
    }
  ]);

  if (loading) return <div>Loading...</div>;

  return (
    <MainLayout>
      <div className="workouts-page">
        <div className="page-header">
          <h1>💪 Workouts</h1>
          <p>Manage and track your fitness workouts</p>
        </div>

        {/* Admin & Trainer: Create Workout */}
        <RoleBasedAccess roles={["admin", "trainer"]}>
          <div className="action-bar">
            <button className="primary-btn">+ Create New Workout</button>
          </div>
        </RoleBasedAccess>

        {/* All Roles: View Workouts */}
        <div className="workouts-container">
          <div className="workouts-grid">
            {workouts.map((workout) => (
              <div key={workout.id} className="workout-card">
                <div className="workout-header">
                  <h3>{workout.name}</h3>
                  <span className="difficulty">{workout.difficulty}</span>
                </div>
                
                <div className="workout-meta">
                  <p><strong>Trainer:</strong> {workout.trainer}</p>
                  <p><strong>Duration:</strong> {workout.duration}</p>
                  <p><strong>Exercises:</strong> {workout.exercises}</p>
                </div>

                <div className="workout-actions">
                  <RoleBasedAccess roles={["member"]}>
                    <button className="action-btn secondary">Start Workout</button>
                  </RoleBasedAccess>

                  <RoleBasedAccess roles={["trainer", "admin"]}>
                    <button className="action-btn secondary">Edit</button>
                    <button className="action-btn danger">Delete</button>
                  </RoleBasedAccess>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
