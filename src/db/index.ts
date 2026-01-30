export const userCollection = {
	maxID: 8,
	collection: [
		{
			id: 1,
			name: "Juan Pérez",
      email: "juan.perez@mail.com",
      postIDs:[2,8]
		},
		{
			id: 2,
			name: "María Gómez",
			email: "maria.gomez@mail.com",
      postIDs:[3]
		},
		{
			id: 3,
			name: "Lucas Rodríguez",
			email: "lucas.rodriguez@mail.com",
      postIDs:[1,5]
		},
		{
			id: 4,
			name: "Ana Fernández",
			email: "ana.fernandez@mail.com",
      postIDs:[6]
		},
		{
			id: 5,
			name: "Sofía Martínez",
			email: "sofia.martinez@mail.com",
      postIDs:[4,7]
		},
		{
			id: 6,
			name: "Matías López",
			email: "matias.lopez@mail.com",
      postIDs:[9]
		},
		{
			id: 7,
			name: "Valentina Ruiz",
			email: "valentina.ruiz@mail.com",
      postIDs:[10]
		},
		{
			id: 8,
			name: "Diego Pereira",
			email: "diego.pereira@mail.com",
      postIDs:[]
		},
	],
};
export const postCollection = {
	maxID: 10,
	collection: [
  {
    id: 1,
    title: "Introducción a GraphQL",
    content: "GraphQL permite a los clientes pedir solo los datos que necesitan.",
    userID: 3
  },
  {
    id: 2,
    title: "Resolvers en profundidad",
    content: "Los resolvers son funciones que conectan el schema con los datos.",
    userID: 1
  },
  {
    id: 3,
    title: "Apollo Server y TypeScript",
    content: "Cómo tipar correctamente los resolvers en Apollo Server.",
    userID: 2
  },
  {
    id: 4,
    title: "Errores comunes en GraphQL",
    content: "Problemas típicos: overfetching, nulls inesperados y ciclos.",
    userID: 5
  },
  {
    id: 5,
    title: "Context y autenticación",
    content: "El context se usa para pasar información de auth a los resolvers.",
    userID: 3
  },
  {
    id: 6,
    title: "Queries vs Mutations",
    content: "Diferencias conceptuales y prácticas entre queries y mutations.",
    userID: 4
  },
  {
    id: 7,
    title: "Paginación en GraphQL",
    content: "Offset pagination, cursor pagination y buenas prácticas.",
    userID: 5
  },
  {
    id: 8,
    title: "Schema Design",
    content: "Cómo diseñar un schema GraphQL mantenible.",
    userID: 1
  },
  {
    id: 9,
    title: "N+1 Problem",
    content: "Cómo evitar el N+1 usando DataLoader.",
    userID: 6
  },
  {
    id: 10,
    title: "Testing de APIs GraphQL",
    content: null,
    userID: 7
  }
  ],
}