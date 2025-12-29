export function validateUserName(userName: string): boolean {
    return !(
        !userName ||
        userName.trim() === "" ||
        userName.length > 20 ||
        userName.includes("/") ||
        userName.length < 3
    );
}
