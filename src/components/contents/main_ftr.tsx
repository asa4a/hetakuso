
export function Footer() {
  return (
    <footer 
      className="relative w-full py-12 w-full border-t">
      <div className="relative z-10 container mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center">
        

        <div className="mb-8 md:mb-0">
          <p className="text-lg">
            &copy; {new Date().getFullYear()} hetakuso
          </p>
          <p className="text-sm">All rights reserved.</p>
        </div>

        <div className="flex flex-col items-start md:items-end">
          <h3 className="text-xl font-bold mb-3">STALK ME</h3>
          <div className="flex gap-6">
            {/* <a href="#" className="hover:text-blue-400 transition-colors">Twitter</a> */}
            <a href="https://www.instagram.com/txtdaricatboy/" className="hover:text-pink-400 transition-colors">Instagram</a>
            <a href="https://discordapp.com/users/930056966909345822" className="hover:text-gray-400 transition-colors">Discord</a>
            <a href="https://music.youtube.com/@nyanhera" className="hover:text-red-500 transition-colors">YouTube Music</a>
          </div>
        </div>

      </div>
    </footer>
  );
}