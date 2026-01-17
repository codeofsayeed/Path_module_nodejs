//My code:Wth error in  resolving path, relative path and separator. in comment lines.

const path = require("path");

//console.log(__dirname);
//console.log(__filename);
const filepath = path.join("ami", "tui", "jabi.txt");
//console.log(filepath);

const data_parse = path.parse(filepath);
//const resolved_path = path.resolve(filepath);
const extract = path.extname(filepath);
const base_name = path.basename(filepath);
const dir_name = path.dirname(filepath);
const is_absolute = path.isAbsolute(filepath);
//const relative_path = path.relative(filepath); //"ami/tui","ami/tui/jabi.txt"[from one path to another path.]
//const sep = path.sep(filepath); //gives the separator used in the path according to the operating system.

console.log({
  data_parse,
  //resolved_path,
  extract,
  base_name,
  dir_name,
  is_absolute,
  //relative_path,
  //sep,
});

module.exports = {
  data_parse,
  //resolved_path,
  extract,
  base_name,
  dir_name,
  is_absolute,
  //relative_path,
  //sep,
};


//With error detection:


{/*const path = require("path");

const filepath = path.join("ami", "tui", "jabi.txt");

const data_parse = path.parse(filepath);
const resolved_path = path.resolve(__dirname, filepath);
const extract = path.extname(filepath);
const base_name = path.basename(filepath);
const dir_name = path.dirname(filepath);
const is_absolute = path.isAbsolute(filepath);
const relative_path = path.relative("ami", filepath);
const sep = path.sep;

console.log({
  data_parse,
  resolved_path,
  extract,
  base_name,
  dir_name,
  is_absolute,
  relative_path,
  sep,
});

module.exports = {
  data_parse,
  resolved_path,
  extract,
  base_name,
  dir_name,
  is_absolute,
  relative_path,
  sep,
};

*/}
