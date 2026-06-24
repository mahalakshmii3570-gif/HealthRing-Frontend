export const notifications = {
  doctor: [
    {
      id: 1,
      patientId: 4,
      type: "critical",
      message: "Rahul Das - Critical Heart Rate",
    },

    {
      id: 2,
      patientId: 2,
      type: "warning",
      message: "Arun Kumar - Low SpO₂",
    },

    {
      id: 3,
      patientId: 1,
      type: "success",
      message: "New Patient Report Uploaded",
    },

    {
      id: 4,
      patientId: 3,
      type: "success",
      message: "New Appointment Request",
    },
  ],

  patient: [
    {
      id: 1,
      type: "success",
      message: "Appointment Approved",
    },

    {
      id: 2,
      type: "success",
      message: "Doctor Added New Remarks",
    },

    {
      id: 3,
      type: "warning",
      message: "Health Alert Detected",
    },
  ],

  family: [
    {
      id: 1,
      type: "success",
      message: "Appointment Scheduled",
    },

    {
      id: 2,
      type: "success",
      message: "Doctor Updated Notes",
    },

    {
      id: 3,
      type: "critical",
      message: "Patient Health Alert",
    },
  ],
};