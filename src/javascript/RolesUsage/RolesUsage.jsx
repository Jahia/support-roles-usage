import React, {useEffect} from 'react';
import {useQuery} from '@apollo/client';
import {useTranslation} from 'react-i18next';
import {Header, LayoutContent, Loader, Paper, Typography} from '@jahia/moonstone';
import styles from './RolesUsage.module.scss';
import {GET_ORPHANED_ACES, GET_ROLES} from './RolesUsage.gql';
import {RolesTable} from './RolesTable';
import {OrphanedAces} from './OrphanedAces';

export const RolesUsageAdmin = () => {
    const {t} = useTranslation('support-roles-usage');

    const {loading: rolesLoading, error: rolesError, data: rolesData, refetch: refetchRoles} =
        useQuery(GET_ROLES, {fetchPolicy: 'network-only'});
    const {loading: orphansLoading, error: orphansError, data: orphansData, refetch: refetchOrphans} =
        useQuery(GET_ORPHANED_ACES, {fetchPolicy: 'network-only'});

    useEffect(() => {
        const prev = document.title;
        document.title = `${t('label.title')} — Jahia Administration`;
        return () => {
            document.title = prev;
        };
    }, [t]);

    const roles = rolesData?.supportRolesUsage?.roles;
    const orphans = orphansData?.supportRolesUsage?.orphanedAces;

    const handleCleanupDone = () => {
        refetchOrphans();
        refetchRoles();
    };

    return (
        <LayoutContent hasPadding className={styles.ru_layout} header={<Header title={t('label.title')}/>}>
            <Paper className={styles.ru_card}>
                <div className={styles.ru_description}>
                    <Typography>{t('label.description')}</Typography>
                </div>
                <h2 className={styles.ru_sectionTitle}>{t('label.rolesSection')}</h2>
                {rolesLoading && <div className={styles.ru_loading} role="status"><Loader size="small"/></div>}
                {rolesError && (
                    <div className={`${styles.ru_alert} ${styles['ru_alert--error']}`} role="alert">
                        {t('label.loadError')}
                    </div>
                )}
                {roles && <RolesTable roles={roles}/>}
            </Paper>

            <Paper className={styles.ru_card}>
                <h2 className={styles.ru_sectionTitle}>{t('label.orphansSection')}</h2>
                {orphansLoading && <div className={styles.ru_loading} role="status"><Loader size="small"/></div>}
                {orphansError && (
                    <div className={`${styles.ru_alert} ${styles['ru_alert--error']}`} role="alert">
                        {t('label.loadError')}
                    </div>
                )}
                {orphans && <OrphanedAces orphans={orphans} onCleanupDone={handleCleanupDone}/>}
            </Paper>
        </LayoutContent>
    );
};

export default RolesUsageAdmin;
