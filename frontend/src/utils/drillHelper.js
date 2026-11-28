export const startDrill = () => {
  localStorage.setItem("drillStatus", "active");
};

export const stopDrill = () => {
  localStorage.setItem("drillStatus", "inactive");
};

export const getDrillStatus = () => {
  return localStorage.getItem("drillStatus") || "inactive";
};
