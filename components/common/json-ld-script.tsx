type JsonLdScriptProps = {
  schema?: string | null;
  id?: string;
};

function parseSchema(schema?: string | null) {
  if (!schema?.trim()) {
    return null;
  }

  try {
    return JSON.parse(schema);
  } catch {
    return null;
  }
}

export default function JsonLdScript({ schema, id }: JsonLdScriptProps) {
  const parsedSchema = parseSchema(schema);

  if (!parsedSchema) {
    return null;
  }

  return (
    <script
      {...(id ? { id } : {})}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(parsedSchema) }}
      async
    />
  );
}

