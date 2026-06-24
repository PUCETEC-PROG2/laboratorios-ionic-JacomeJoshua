import { 
  IonContent, 
  IonHeader, 
  IonList, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonLoading,
  IonToast,
  useIonViewWillEnter
} from '@ionic/react';
import React, { useState } from 'react';
import './Tab1.css';
import RepoItem from '../components/RepoItem';
import { getGitHubRepos } from '../services/githubService';
import { Repository } from '../interfaces/Repository';

const Tab1: React.FC = () => {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const loadRepositories = async () => {
    setLoading(true);
    try {
      const data = await getGitHubRepos();
      
      const formattedRepos: Repository[] = data.map((repo: any) => ({
        name: repo.name,
        description: repo.description || 'Sin descripción disponible',
        language: repo.language || 'No especificado',
        avatarurl: repo.owner.avatar_url
      }));
      
      setRepos(formattedRepos);
    } catch (error) {
      setErrorMessage('Error al cargar los repositorios de GitHub');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  useIonViewWillEnter(() => {
    loadRepositories();
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Repositorios</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Repositorios</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonLoading
          isOpen={loading}
          message={'Obteniendo repositorios desde GitHub...'}
        />

        <IonList>
          {repos.map((repo) => (
            <RepoItem key={repo.name} {...repo} />
          ))}
        </IonList>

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

export default Tab1;