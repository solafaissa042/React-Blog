import {Link} from 'react-router-dom'

const Post = ({ post }) => {
  return (
    <article className='post'>
        <Link style={{textDecoration: 'none', display:'flex', flexDirection:'column',justifyContent:'space-around',height:'180px', padding:'5px'}} to={`/post/${post.id}`}>
            <h2>{post.title}</h2>
            <p className='postdate'>{post.datetime}</p>
        </Link>
        <p className='postbody'>
            {(post.body).length <= 25
              ? post.body
              : `${(post.body).slice(0,25)}...`
            
            }
        </p>
    </article>
  )
}

export default Post