// TheMealDB keeps ingredients in 20 separate fields (strIngredient1..20),
// so we loop through them and keep only the ones that are filled in
export function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      list.push({ name: name.trim(), measure: measure ? measure.trim() : "" });
    }
  }
  return list;
}

// Turns the long instructions text into a list of steps
export function getSteps(instructions) {
  if (!instructions) return [];
  return (
    instructions
      .split(/\r?\n/)
      .map((line) => line.trim())
      // drop empty lines and lines that only say "STEP 1"
      .filter((line) => line && !/^step\s*\d+:?$/i.test(line))
      // some recipes already start lines with "1." or "2)", remove that
      .map((line) => line.replace(/^\d+[.)]\s*/, ""))
  );
}
