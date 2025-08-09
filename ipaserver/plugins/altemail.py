from ipaserver.plugins.user import user
from ipalib.parameters import Str
from ipalib import _

takes_params = (
    Str('mailalternateaddress*',
        cli_name='altemail',
        label=_('E-mail Alias'),
        doc=_('E-Mail Alias'),
        multivalue=True,
    ),
)

user.takes_params += takes_params