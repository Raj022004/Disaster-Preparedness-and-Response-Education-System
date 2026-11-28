// Utility functions to manage uploaded videos in localStorage

// export const saveVideo = (video) => {
//   let videos = JSON.parse(localStorage.getItem("videos")) || [];
//   videos.push(video);
//   localStorage.setItem("videos", JSON.stringify(videos));
// };

// export const getVideos = () => {
//   return JSON.parse(localStorage.getItem("videos")) || [];
// };
// Save a new module
export const saveModule = (newModule) => {
  const modules = JSON.parse(localStorage.getItem("modules")) || [];
  modules.push(newModule);
  localStorage.setItem("modules", JSON.stringify(modules));
};

// Get all modules
export const getModules = () => {
  return JSON.parse(localStorage.getItem("modules")) || [];
};

// Get single module by id
export const getModuleById = (id) => {
  const modules = JSON.parse(localStorage.getItem("modules")) || [];
  return modules.find((m) => m.id === id);
};

//
export const saveVideo = (video) => {
  const existing = JSON.parse(localStorage.getItem("videos") || "[]");
  existing.push(video);
  localStorage.setItem("videos", JSON.stringify(existing));
};

