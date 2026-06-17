import { 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonContent, 
  IonHeader, 
  IonItem, 
  IonLabel, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonLoading,
  IonToast
} from '@ionic/react';
import React, { useEffect, useState } from 'react';
import './Tab3.css';
import { getGitHubProfile } from '../services/githubService';

const Tab3: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const data = await getGitHubProfile();
        setUser(data);
      } catch (error) {
        setErrorMessage('Error al cargar el perfil de GitHub');
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };
    loadUserProfile();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Perfil de Usuario</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        
        <IonLoading isOpen={loading} message={'Obteniendo información...'} />

        <div className="profile-wrapper">
          {user && (
            <IonCard className="profile-card">
              <IonCardHeader className="profile-header">
                <div className="avatar-container">
                  <img src={user.avatar_url} alt="Avatar" className="large-avatar" />
                </div>
                <div className="name-container">
                  <h2 className="user-fullname">{user.name || 'Usuario de GitHub'}</h2>
                  <p className="user-username">@{user.login}</p>
                </div>
              </IonCardHeader>

              <IonCardContent className="ion-text-center">
                <div className="stats-container">
                  <IonItem lines="none" className="stat-item">
                    <IonLabel>
                      <strong>Repositorios públicos:</strong> {user.public_repos}
                    </IonLabel>
                  </IonItem>
                  <IonItem lines="none" className="stat-item">
                    <IonLabel>
                      <strong>Seguidores:</strong> {user.followers}
                    </IonLabel>
                  </IonItem>
                  <IonItem lines="none" className="stat-item">
                    <IonLabel>
                      <strong>Siguiendo:</strong> {user.following}
                    </IonLabel>
                  </IonItem>
                </div>
              </IonCardContent>
            </IonCard>
          )}
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={errorMessage}
          duration={3000}
          color="danger"
        />
      </IonContent>
    </IonPage>
  );
};

export default Tab3;