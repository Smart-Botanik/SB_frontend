type FlatValues = Record<string, unknown>;

export type ProjectionFieldDefinition = {
  fieldId: string;
  path: string;
};

function setAtPath(target: Record<string, unknown>, path: string, value: unknown) {
  const segments = path.split(".").filter(Boolean);
  if (!segments.length) return;

  let cursor: Record<string, unknown> = target;
  for (let i = 0; i < segments.length; i += 1) {
    const segment = segments[i];
    const isLeaf = i === segments.length - 1;
    if (isLeaf) {
      cursor[segment] = value;
      return;
    }

    const next = cursor[segment];
    if (!next || typeof next !== "object" || Array.isArray(next)) {
      cursor[segment] = {};
    }
    cursor = cursor[segment] as Record<string, unknown>;
  }
}

export function buildTreeFromFields(
  flatValues: FlatValues,
  fields: ProjectionFieldDefinition[],
) {
  const tree: Record<string, unknown> = {};

  for (const field of fields) {
    if (!(field.fieldId in flatValues)) continue;
    setAtPath(tree, field.path, flatValues[field.fieldId]);
  }

  return tree;
}
