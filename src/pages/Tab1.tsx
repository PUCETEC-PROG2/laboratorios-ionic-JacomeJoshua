import { 
  IonContent, 
  IonHeader, 
  IonList, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonLoading,
  IonToast,
  useIonViewWillEnter,
  IonAlert,
  IonRefresher,
  IonRefresherContent
} from '@ionic/react';
import React, { useState, useEffect } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import './Tab1.css';
import RepoItem from '../components/RepoItem';
import { getGitHubRepos, deleteGitHubRepo } from '../services/githubService';
import { Repository } from '../interfaces/Repository';

const Tab1: React.FC = () => {
  const history = useHistory();
  const location = useLocation<any>();

  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastColor, setToastColor] = useState<"success" | "danger">("success");

  const [showDeleteAlert, setShowDeleteAlert] = useState<boolean>(false);
  const [repoToDelete, setRepoToDelete] = useState<{owner: string, name: string} | null>(null);

  // Función auxiliar para formatear la respuesta de GitHub
  const formatRepositories = (data: any[]): Repository[] => {
    return data.map((repo: any) => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      owner: repo.owner,
      description: repo.description || 'Sin descripción disponible',
      language: repo.language || 'No especificado',
      avatarurl: repo.owner?.avatar_url,
      private: repo.private,
      html_url: repo.html_url,
      stargazers_count: repo.stargazers_count || 0,
      forks_count: repo.forks_count || 0,
      updated_at: repo.updated_at
    }));
  };

  const loadRepositories = async (attempt: number = 1) => {
    setLoading(true);
    try {
      const data = await getGitHubRepos();
      const formattedRepos = formatRepositories(data);
      setRepos(formattedRepos);
      console.log(`✅ Repos cargados correctamente (${formattedRepos.length} repos)`);
    } catch (error: any) {
      console.error("Error cargando repos:", error);
      if (attempt < 3) {
        console.log(`🔄 Intento ${attempt + 1}...`);
        setTimeout(() => loadRepositories(attempt + 1), 800);
        return;
      }
      setToastMessage('Error al cargar los repositorios de GitHub');
      setToastColor("danger");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  useIonViewWillEnter(() => {
    loadRepositories();
  });

  
  useEffect(() => {
    if (location.state?.refresh) {
      if (location.state?.updatedRepo) {
        const updated = location.state.updatedRepo as Repository;
        setRepos(prevRepos => 
          prevRepos.map(repo => repo.id === updated.id ? { ...repo, ...updated } : repo)
        );
        setToastMessage('✅ Repositorio actualizado correctamente');
        setToastColor("success");
        setShowToast(true);
      } else {
        loadRepositories();
      }
      history.replace({ pathname: location.pathname, state: {} });
    }
  }, [location.state]);

  const handleEdit = (repo: Repository) => {
    history.push('/tab2', { repoToEdit: repo });
  };

  const handleDelete = (owner: string, name: string) => {
    setRepoToDelete({ owner, name });
    setShowDeleteAlert(true);
  };

  
  const confirmDelete = async () => {
    if (!repoToDelete) return;
    setLoading(true);
    try {
      
      await deleteGitHubRepo(repoToDelete.owner, repoToDelete.name);
      
      
      setRepos(prevRepos => 
        prevRepos.filter(repo => !(repo.name === repoToDelete.name && repo.owner?.login === repoToDelete.owner))
      );

      setToastMessage('Repositorio eliminado correctamente');
      setToastColor("success");
      setShowToast(true);

      
      setTimeout(async () => {
        try {
          const newData = await getGitHubRepos(); // Esto viaja con el Timestamp anti-caché
          const formatted = formatRepositories(newData);
          setRepos(formatted);
        } catch (e) {
          console.error("Error en sincronización en segundo plano:", e);
        }
      }, 1500);

    } catch (error) {
      setToastMessage('Error al eliminar el repositorio');
      setToastColor("danger");
      setShowToast(true);
    } finally {
      setLoading(false);
      setShowDeleteAlert(false);
      setRepoToDelete(null);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Repositorios</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonRefresher slot="fixed" onIonRefresh={(e) => {
          loadRepositories().then(() => e.detail.complete());
        }}>
          <IonRefresherContent />
        </IonRefresher>

        <IonLoading isOpen={loading} message={'Sincronizando con GitHub...'} />

        <IonList>
          {repos.map((repo) => (
            <RepoItem 
              key={repo.id || repo.name} 
              {...repo} 
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </IonList>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          color={toastColor}
        />

        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => setShowDeleteAlert(false)}
          header="Eliminar Repositorio"
          message={`¿Eliminar <strong>${repoToDelete?.name}</strong>?`}
          buttons={[
            { text: 'Cancelar', role: 'cancel' },
            { text: 'Eliminar', handler: confirmDelete, role: 'destructive' }
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;