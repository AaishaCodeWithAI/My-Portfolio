import { me } from '../data';
export default function Footer() {
  return <footer>
    <a href={me.github}>GitHub</a>
    <a href={me.linkedin}>LinkedIn</a> 
    <a href={`mailto:${me.email}`}>Email</a>
    <a href="#dashboard">Admin Dashboard</a>
  </footer>;
}
