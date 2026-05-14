function rps(user, comp) {
    if(user === comp) return "draw"
    if(user === "rock" && comp === "scissor") return "user";
    if(user === "scissor" && comp === "paper") return "user";
    if(user === "paper" && comp === "rock") return "user";
    return "comp";
}
console.log(rps("paper", "rock"));
