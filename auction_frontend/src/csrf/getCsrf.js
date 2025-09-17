import Cookies from 'js-cookie'

export default function getCsrf(){
   const  csrfToken = Cookies.get('csrftoken')
    return csrfToken
}