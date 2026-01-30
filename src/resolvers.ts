import { UserController } from "./controllers/user";
import { PostController } from "./controllers/post";

export const resolvers = {
  Query: {
    users: () => UserController.getDatosUsuario(),
    user: (_: any, args: any) => {
      const id = Number(args.id);
      if (!id) {
        return null
      }
      return UserController.getUserByPk(id)
    },
    posts: () => PostController.getDatosPost(),
    post: (_: any, args: any) => {
      const id = Number(args.id);
      if (isNaN(id)) {
        return null;
      }
      return PostController.getPostByPk(id);
    },
  },
  Post: {
    author: (parent: any) => {
      const authorId = Number(parent.userID);
      if (isNaN(authorId)) {
        return null;
      }
      return UserController.getUserByPk(authorId);
    },
  },
  User: {
    posts: (parent: any) => {
      const userID = Number(parent.id);
      if (isNaN(userID)) {
        throw new Error("Author inválido");
      }
      return PostController.getDatosPost().filter(post => post.userID === userID);
    }
  },
  Mutation: { 
    createUser: (_:any, args: { name: string; email: string }) => { 
      return UserController.addUserToCollection(args.email, args.name);
    },
    createPost: (_: any, { title, content, authorId }:{title: string, content: string, authorId: string}) => { 
      if (!UserController.existsUserById(Number(authorId))) { 
        return null;
      }
      const newPost = PostController.addPostToCollection(title, content, Number(authorId));
      UserController.addPostToUser(Number(authorId), newPost.id);
      return newPost;
    }
  }
};