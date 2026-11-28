// Get all modules from localStorage
export const getModules = () => {
  return JSON.parse(localStorage.getItem("modules")) || [];
};

// Save a new module to localStorage
export const saveModule = (module) => {
  const modules = getModules();
  // Ensure ID is string to avoid number/string mismatches
  const moduleData = { ...module, id: module.id.toString() };
  modules.push(moduleData);
  localStorage.setItem("modules", JSON.stringify(modules));
};

// Get a module by ID
export const getModuleById = (id) => {
  const modules = getModules();
  // Convert both sides to string to avoid type mismatch
  return modules.find((m) => m.id.toString() === id.toString());
};

// Update an existing module
export const updateModule = (updatedModule) => {
  let modules = getModules();
  updatedModule.id = updatedModule.id.toString();
  modules = modules.map((m) =>
    m.id.toString() === updatedModule.id ? updatedModule : m
  );
  localStorage.setItem("modules", JSON.stringify(modules));
};

// Delete a module by ID
export const deleteModule = (id) => {
  let modules = getModules();
  modules = modules.filter((m) => m.id.toString() !== id.toString());
  localStorage.setItem("modules", JSON.stringify(modules));
};
