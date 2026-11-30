import React from 'react';
import { navigation, Toast } from 'nr1';
import { isProxyableUrl } from '../utils/proxy';

const Header = ({
  title,
  provider,
  statusInput,
  statusPalPageLink,
  accountId
}) => {
  const commonProviders = [
    'statusPage',
    'google',
    'statusIO',
    'rss',
    'azure',
    'okta',
    'oci'
  ];

  // Only https URLs may be opened; blocks javascript:/data: scheme injection.
  const openExternal = url => {
    if (isProxyableUrl(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      Toast.showToast({
        title: 'Invalid link',
        description: 'Status page link must use https://',
        type: Toast.TYPE.CRITICAL
      });
    }
  };

  const handleHeaderClick = () => {
    if (provider === 'nrql') {
      const qBuilder = {
        id: 'data-exploration.query-builder',
        urlState: {
          initialActiveInterface: 'nrqlEditor',
          initialAccountId: accountId,
          initialNrqlValue: statusInput,
          initialWidget: {
            visualization: {
              id: 'viz.table'
            }
          },
          isViewingQuery: true
        }
      };

      navigation.openStackedNerdlet(qBuilder);
    }

    if (provider === 'workload') {
      window
        .open(
          `https://one.newrelic.com/redirect/entity/${encodeURIComponent(
            statusInput
          )}`,
          '_blank'
        )
        .focus();
    }

    if (provider === 'statusPal') {
      if (statusPalPageLink) {
        openExternal(statusPalPageLink);
      } else {
        Toast.showToast({
          title: 'No Status Pal link configured',
          description: 'Configure Status Pal link',
          type: Toast.TYPE.CRITICAL
        });
      }
    }

    if (provider === 'apple') {
      window
        .open('https://www.apple.com/support/systemstatus/', '_blank')
        .focus();
    }

    if (provider === 'awsHealth') {
      window
        .open('https://health.aws.amazon.com/health/status', '_blank')
        .focus();
    }

    if (provider === 'azure') {
      window
        .open('https://azure.status.microsoft/en-us/status', '_blank')
        .focus();
    }

    if (provider === 'okta') {
      window.open('https://status.okta.com/', '_blank').focus();
    }

    if (commonProviders.includes(provider)) {
      openExternal(statusInput);
    }
  };

  return (
    <div onClick={() => handleHeaderClick()} className="status-header">
      {title.includes('http') ? (
        <img src={title} className="image-title" alt={provider} />
      ) : (
        <h2 className="plain-title">{title}</h2>
      )}
    </div>
  );
};

export default Header;
