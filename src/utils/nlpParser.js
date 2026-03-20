import nlp from 'compromise';
// optional plugins for compromise can be added here if needed, such as compromise-dates

/**
 * Basic heuristic parsing + NLP for document-to-data conversion.
 * 
 * Strategy:
 * 1. Split text into paragraphs or lines (representing contextual units).
 * 2. For each unit, extract tasks, dates/deadlines, and named entities (people/orgs/places).
 * 3. Construct a structured record for each meaningful unit.
 */
export const extractDataFromText = (rawText) => {
  if (!rawText) return [];

  // Basic normalization: double newlines usually separate semantic blocks.
  const blocks = rawText
    .split(/\n\s*\n/)
    .map(b => b.trim())
    .filter(b => b.length > 0);

  const structuredData = [];

  // Parse each block to extract information
  blocks.forEach((block) => {
    const doc = nlp(block);

    // Extract Dates
    // compromise has a basic date extraction, but dates plugin is better.
    // For this prototype, we'll rely on basic 'match' or use regex fallback.
    let dateStr = "";
    
    // Quick heuristic: simple date regex or keywords
    const dateMatch = block.match(/due\s+(?:on\s+)?(\w+\s+\d{1,2}(?:st|nd|rd|th)?,?\s*\d{4}|\d{1,2}\/\d{1,2}\/\d{2,4}|today|tomorrow|next\s+\w+)/i);
    if (dateMatch) {
      dateStr = dateMatch[1];
    } else {
      // Try compromise extraction
      const dates = doc.match('#Date');
      if (dates.found) {
        dateStr = dates.out('array').join(', ');
      }
    }

    // Extract Entities (People, Orgs, Places)
    let entities = [];
    const people = doc.people().out('array');
    const orgs = doc.organizations().out('array');
    const places = doc.places().out('array');

    if (people.length > 0) entities.push(...people);
    if (orgs.length > 0) entities.push(...orgs);
    if (places.length > 0) entities.push(...places);

    const entitiesStr = [...new Set(entities)].join(', ');

    // Extract Task/Action item
    // Look for verbs or imperatives
    let taskDesc = block; // Default to whole block
    
    // Heuristic: If it starts with a bullet point, remove it
    taskDesc = taskDesc.replace(/^[-*•]\s*/, '');

    // Heuristic: If it has "TODO:" or "Task:" prefix
    const explicitTask = taskDesc.match(/(?:TODO|Task):\s*(.*)/i);
    if (explicitTask) {
      taskDesc = explicitTask[1];
    }

    // Determine Context
    let context = "Note";
    if (explicitTask || doc.match('#Verb').found) {
      context = "Action Item";
    }
    
    // Push the row if it seems meaningful (e.g., > 10 chars)
    if (taskDesc.length > 10) {
      structuredData.push({
        id: Math.random().toString(36).substr(2, 9),
        task: taskDesc.length > 120 ? taskDesc.substring(0, 117) + '...' : taskDesc,
        deadline: dateStr || 'None',
        entities: entitiesStr || 'None',
        context: context
      });
    }
  });

  return structuredData;
};
