# GraphQL Users & Posts API

Pequeño proyecto para practicar GraphQL con Node.js y TypeScript, modelando un sistema simple de usuarios y posts.

La idea principal del proyecto fue entender cómo funcionan:

* Schemas GraphQL
* Resolvers
* Relaciones entre tipos
* Mutations
* Context
* Organización del código con controllers

## Tecnologías usadas

* Node.js
* TypeScript
* Apollo Server
* GraphQL

## Descripción

Este servidor permite gestionar:

### Usuarios

Cada usuario tiene:

* **id**
* **name**
* **email**
* **posts asociados**

### Posts

Cada post tiene:

* **id**
* **title**
* **content**
* **author (usuario que lo creo)**

## Instalación

Clonar el repositorio:

```bash
git clone <repo-url>
cd <repo>
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el servidor:

```bash
npm run dev
```

El servidor quedará disponible en:

```
http://localhost:4000
```

---

## Ejemplos de Queries

### Obtener todos los usuarios

```graphql
query {
  users {
    id
    name
    email
    posts {
      title
    }
  }
}
```

---

### Obtener todos los posts

```graphql
query {
  posts {
    title
    author {
      name
      email
    }
  }
}
```