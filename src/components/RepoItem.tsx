import { 
  IonIcon, 
  IonItem, 
  IonItemOption, 
  IonItemOptions, 
  IonItemSliding, 
  IonLabel, 
  IonThumbnail 
} from '@ionic/react';
import './RepoItem.css';
import React from 'react';
import { pencil, trash } from 'ionicons/icons';
import { Repository } from '../interfaces/Repository';

interface RepoItemProps extends Repository {
  onEdit?: (repo: Repository) => void;
  onDelete?: (owner: string, repoName: string) => void;
}

const RepoItem: React.FC<RepoItemProps> = (props) => {
  const { onEdit, onDelete, ...repository } = props;

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("🖊️ handleEdit llamado desde RepoItem:", repository.name);
    if (onEdit) onEdit(repository as Repository);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("🗑️ handleDelete llamado desde RepoItem:", repository.name);
    if (onDelete && repository.owner?.login) {
      onDelete(repository.owner.login, repository.name);
    }
  };

  const avatarUrl = repository.avatarurl || repository.owner?.avatar_url || '';

  return (
    <IonItemSliding>
      <IonItem>
        <IonThumbnail slot="start">
          <img src={avatarUrl || 'https://ionicframework.com/docs/img/demos/avatar.svg'} alt={repository.name} />
        </IonThumbnail>
        <IonLabel>
          <h3>{repository.name}</h3>
          <p>{repository.description}</p>
          <p><strong>Lenguaje:</strong> {repository.language || 'No especificado'}</p>
        </IonLabel>
      </IonItem>
      
      <IonItemOptions side="end">
        <IonItemOption color="primary" onClick={handleEdit}>
          <IonIcon icon={pencil} slot="icon-only" />
        </IonItemOption>
        
        <IonItemOption color="danger" onClick={handleDelete}>
          <IonIcon icon={trash} slot="icon-only" />
        </IonItemOption>
      </IonItemOptions>
    </IonItemSliding>
  );
};

export default RepoItem;