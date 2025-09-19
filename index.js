import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema.js";
import { users, posts, comments } from "./_db.js";
const resolvers = {
    Query:{
        users:()=> users,
        posts:()=> posts,
        comments:()=> comments,
        user: (_, {id})=> users.find(user=> user.id === id),
        post: (_, {id})=> posts.find(post=> post.id === id),
        comment: (_, {id})=> comments.find(comment=> comment.id === id),
        
    }
}
const server= new ApolloServer({
    typeDefs,
    resolvers
})

const {url}= await startStandaloneServer(server,{
    listen:{
        port:4000
    }
})

console.log(`Server ready at ${url}`)