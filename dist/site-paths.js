export const homepage = language => language === "th" ? "th/" : "";
export const directory = language => language + "/milestones/";
export const category = (language, group) => directory(language) + "category/" + group + "/";
export const article = (language, id) => directory(language) + id + "/";
