export const BlogById = `
  query BlogPostById($id:String!, $preview:Boolean!) {
    blogPost(id:$id, preview:$preview) {
      sys { id }
      title
      createdTime
      banner { url title }
      content { json }
    }
  }
`;

export const BlogPosts = `
  query BlogPosts($limit:Int!,$skip:Int!,$preview:Boolean!) {
    blogPostCollection(limit:$limit, skip:$skip, order:[createdTime_DESC], preview:$preview) {
      total
      items {
        sys { id }
        title
        createdTime
        banner { url width height description }
        categories {
          ... on Category {
            name
            slug
          }
        }
        content {
            json
        }
      }
    }
  }
`;

export const Categories = `
  query Categories($preview: Boolean!) {
    categoryCollection(order: [name_ASC], preview:$preview) {
      total
      items { 
        sys {
                id
            }
            name
            slug
        }
    }
}
`;

