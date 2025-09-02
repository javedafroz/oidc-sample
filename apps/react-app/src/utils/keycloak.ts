import Keycloak from 'keycloak-js'

const keycloakConfig = {
  url: 'http://localhost:8080/',
  realm: 'demo-realm',
  clientId: 'react-demo-client',
}

const keycloak = new Keycloak(keycloakConfig)

export const initKeycloak = async (): Promise<boolean> => {
  try {
    const authenticated = await keycloak.init({
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
      checkLoginIframe: false,
    })
    
    if (authenticated) {
      // Set up token refresh
      setInterval(() => {
        keycloak.updateToken(70).catch(() => {
          console.error('Failed to refresh token')
        })
      }, 60000) // Check every minute
    }
    
    return authenticated
  } catch (error) {
    console.error('Failed to initialize Keycloak', error)
    return false
  }
}

export const getRolesFromToken = (): string[] => {
  if (!keycloak.tokenParsed) return []
  
  const realmRoles = keycloak.tokenParsed.realm_access?.roles || []
  const clientRoles = keycloak.tokenParsed.resource_access?.[keycloakConfig.clientId]?.roles || []
  
  return [...realmRoles, ...clientRoles]
}

export const getUserInfo = () => {
  if (!keycloak.tokenParsed) return null
  
  return {
    id: keycloak.tokenParsed.sub || '',
    username: keycloak.tokenParsed.preferred_username || '',
    email: keycloak.tokenParsed.email || '',
    firstName: keycloak.tokenParsed.given_name || '',
    lastName: keycloak.tokenParsed.family_name || '',
    roles: getRolesFromToken(),
  }
}

export default keycloak
