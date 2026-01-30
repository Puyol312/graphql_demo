import { userCollection } from "../db";
import { User } from "../types"

class IUserControler {
  private static instance: IUserControler; 
  private data:User[] = userCollection.collection;
  private id = userCollection.maxID;
  public static getInstance(): IUserControler { 
    if (!IUserControler.instance) {
      IUserControler.instance = new IUserControler();
    }
    return IUserControler.instance;
  }
  public getDatosUsuario() { 
    return this.data;
  }
  public getUserByPk(id: number) { 
    return this.data.find(user => user.id === id) ?? null;
  }
  public deleteUserByPk(id: number) { 
    const index = this.data.findIndex(user => user.id === id);
    if (index === -1) {
      return null;
    }
    const [deletedUser] = this.data.splice(index, 1);
    return deletedUser;
  }
  public addUserToCollection(email: string, name: string) { 
    const newId = this.getNewUserId();
    const newUser:User = {
      id:newId,
      name,
      email,
      postIDs:[],
    }
    this.data.push(newUser);
    return newUser;
  }
  public existsUserById(id: number): boolean { 
    return this.data.some(user => user.id === id);
  }
  public addPostToUser(userID:number ,postID:number) { 
    const user = this.getUserByPk(userID);
    if (!user) return null;

    if (!user.postIDs.includes(postID)) {
      user.postIDs.push(postID);
    }

    return user;
  }
  private getNewUserId() { 
    return this.id++;
  }
}

export const UserController = IUserControler.getInstance();