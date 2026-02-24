export const fetchGitHubUser = async (username: String) => {
     const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/users/${username}`);

            if(!res.ok) throw new Error('Failed to fetch data');

            const data = await res.json();
            console.log(data)
            return data
}

