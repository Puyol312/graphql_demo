export type User = {
  id: number,
  name:string,
  email: string,
  postIDs: number[],
}
export type Post = {
  id: number,
  title: string,
  content: string | null,
  userID: number
}