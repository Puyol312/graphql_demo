import { postCollection } from "../db";
import { Post } from "../types";

class IPostControler {
  private static instance: IPostControler;
  data:Post[] = postCollection.collection;
  id = postCollection.maxID;
  public static getInstance() { 
    if (!IPostControler.instance) {
      IPostControler.instance = new IPostControler();
    }
    return IPostControler.instance;
  }
  public getDatosPost() { 
    return this.data;
  }
  public getPostByPk(id: number) { 
    return this.data.find(post => post.id === id) ?? null;
  }
  public deletePostByPk(id: number) { 
    const index = this.data.findIndex(post => post.id === id);
    if (index === -1) {
      return null;
    }
    const [deletedPost] = this.data.splice(index, 1);
    return deletedPost;
  }
  public addPostToCollection(title: string, content: string, userID: number) {
    const newId = this.getNewUserId();
    const newPost:Post = {
      id:newId,
      title,
      content,
      userID
    }
    this.data.push(newPost);
    return newPost;
  }
  private getNewUserId() { 
    return this.id++;
  }
}
export const PostController = IPostControler.getInstance();